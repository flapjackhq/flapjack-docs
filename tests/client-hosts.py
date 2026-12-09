"""Execute every non-JS hosted connection fence with the pinned real client.

Only HTTP is replaced. Host selection, down-host state, retries and errors are
owned by the library. A second write reuses the first write's down-host state.
"""
from pathlib import Path
import os
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
ENV = dict(os.environ, FLAPJACK_APPLICATION_ID="test-app", FLAPJACK_API_KEY="test-key-not-a-secret", GOWORK="off", GOENV="off", GOFLAGS="-mod=readonly -trimpath")
PYTHON = '''
from requests import Session, Response
from urllib.parse import urlparse
from algoliasearch.http.exceptions import AlgoliaUnreachableHostException
from importlib.metadata import version
assert version('algoliasearch') == '4.53.1'
attempted = []
def unavailable(self, request, **kwargs):
    attempted.append(urlparse(request.url).hostname)
    reply = Response()
    reply.status_code, reply.reason = 503, 'controlled unavailable'
    reply._content = b'{"message":"controlled unavailable"}'
    reply.headers['Content-Type'] = 'application/json'
    return reply
Session.send = unavailable
'''
PYTHON_END = '''
assert [host.url for host in config.hosts.read()] == ['search.flapjack.foo', 'search-2.flapjack.foo', 'search-3.flapjack.foo']
for call in range(2):
    start = len(attempted)
    try:
        client.save_object('counter', {'objectID': 'one'})
    except AlgoliaUnreachableHostException:
        pass
    else:
        raise AssertionError('unavailable write succeeded')
    assert attempted[start:] == ['search.flapjack.foo'], (call, attempted[start:])
client.close()
'''
PHP = r'''
$probe = new class implements \Algolia\AlgoliaSearch\Http\HttpClientInterface {
    public $attempted = [];
    public function sendRequest(\Psr\Http\Message\RequestInterface $request, $timeout, $connectTimeout) {
        $this->attempted[] = $request->getUri()->getHost();
        return new \Algolia\AlgoliaSearch\Http\Psr7\Response(503, ['Content-Type'=>'application/json'], '{"message":"controlled unavailable"}');
    }
};
'''
PHP_END = r'''
if ($hosts->read() !== ['search.flapjack.foo','search-2.flapjack.foo','search-3.flapjack.foo']) { throw new \Exception('read hosts'); }
if (SearchClient::VERSION !== '4.55.1') { throw new \Exception('wrong client version'); }
for ($call=0; $call<2; $call++) {
    $start = count($probe->attempted);
    try { $client->saveObject('counter', ['objectID'=>'one']); throw new \LogicException('unavailable write succeeded'); }
    catch (\Algolia\AlgoliaSearch\Exceptions\UnreachableException $e) {}
    if (array_slice($probe->attempted,$start) !== ['search.flapjack.foo']) { throw new \Exception('write replayed: '.json_encode($probe->attempted)); }
}
'''
RUBY = '''
require 'algolia'
raise 'wrong client version' unless Gem.loaded_specs['algolia'].version.to_s == '3.51.1'
probe = Object.new
attempted = []
probe.define_singleton_method(:send_request) do |host, *args|
  attempted << host.url
  Algolia::Http::Response.new(status: 503, error: '{"message":"controlled unavailable"}', headers: {})
end
'''
RUBY_END = '''
target = defined?(writer) ? writer : client
2.times do |call|
  start = attempted.length
  begin
    target.save_object('counter', {'objectID'=>'one'})
    raise 'unavailable write succeeded'
  rescue Algolia::AlgoliaUnreachableHostError
  end
  raise "write replayed #{call}: #{attempted[start..]}" unless attempted[start..] == ['search.flapjack.foo']
end
raise 'read hosts' unless search_config.hosts.map(&:url) == ['search.flapjack.foo','search-2.flapjack.foo','search-3.flapjack.foo']
'''
GO_END = '''
type wireProbe struct { attempted []string }
func (p *wireProbe) Request(req *http.Request, _ time.Duration, _ time.Duration) (*http.Response,error) {
 p.attempted = append(p.attempted, req.URL.Hostname())
 return &http.Response{StatusCode:503,Body:io.NopCloser(strings.NewReader(`{"message":"controlled unavailable"}`)),Header:http.Header{},Request:req},nil
}
'''
GO_CALLS = '''
_,err = client.SearchSingleIndex(client.NewApiSearchSingleIndexRequest("counter"))
if err==nil || strings.Join(probe.attempted,",")!="search.flapjack.foo,search-2.flapjack.foo,search-3.flapjack.foo" {panic("read hosts")}
for call:=0;call<2;call++ {
 start:=len(probe.attempted)
 _,err = client.SaveObject(client.NewApiSaveObjectRequest("counter",map[string]any{"objectID":"one"}))
 if err==nil || len(probe.attempted[start:])!=1 || probe.attempted[start]!="search.flapjack.foo" {panic("write replayed or unavailable write succeeded")}
}
'''

def run(language, source, directory):
    if language == 'python':
        source = PYTHON + source + PYTHON_END
        command = [ENV.get('CLIENT_PYTHON', str(ROOT/'.client-tools/python/bin/python')), 'proof.py']
        filename = 'proof.py'
    elif language == 'php':
        source = source.replace("require 'vendor/autoload.php';", "require getenv('CLIENT_PHP_AUTOLOAD');\n"+PHP)
        source = source.replace('Algolia::getHttpClient()', '$probe') + PHP_END
        command, filename = ['php', 'proof.php'], 'proof.php'
    elif language == 'ruby':
        source = re.sub(r'(\w+) = Algolia::SearchClient.create_with_config\((\w+)\)', r'\2.requester = probe\n\1 = Algolia::SearchClient.create_with_config(\2)', source)
        source = RUBY + source + RUBY_END
        command = (['bundle', 'exec'] if ENV.get('BUNDLE_GEMFILE') else []) + [ENV.get('CLIENT_RUBY', 'ruby'), 'proof.rb']
        filename = 'proof.rb'
    else:
        source = source.replace('"os"', '"os"\n"net/http"\n"io"\n"strings"\n"time"')
        source = source.replace('client, err :=', 'probe := &wireProbe{}\nclient, err :=', 1)
        source = source.replace('Hosts: []transport.StatefulHost{', 'Requester:probe,\nHosts: []transport.StatefulHost{', 1)
        source = source.replace('_ = client // Use this client for your Search API calls.', GO_CALLS) + GO_END
        for name in ['go.mod','go.sum']: (directory/name).write_bytes((ROOT/'tests/clients'/name).read_bytes())
        command, filename = ['go','run','-mod=readonly','-trimpath','.'], 'main.go'
    (directory/filename).write_text(source)
    subprocess.run(command, cwd=directory, env=ENV, check=True, timeout=120)

if __name__ == '__main__':
    count = 0
    for page in sorted((ROOT/'src/content/docs').rglob('*')):
        if page.suffix not in ['.md','.mdx']: continue
        for label, source in re.findall(r'```([^\n]*)\n([\s\S]*?)```', page.read_text()):
            if not re.search(r'hosts?|SearchConfig|SearchClient|NewClientWithConfig|search(?:-[23])?\.flapjack\.foo', source, re.I): continue
            language = label.split()[0]
            if language in ['js','javascript','jsx','ts','typescript','tsx']: continue  # real-client Node suite
            if language in ['sh','bash','shell','text']:
                assert 'search-2.flapjack.foo' not in source and 'search-3.flapjack.foo' not in source, str(page)
                continue
            assert language in ['python','php','ruby','go'], f'unchecked host example: {page} {label}'
            print(f'{page.relative_to(ROOT)} {language}: first + second write', flush=True)
            with tempfile.TemporaryDirectory(prefix='docs-client-proof-') as directory:
                run(language, source, Path(directory))
            count += 1
    assert count >= 4, 'missing real-client connection proofs'
    print(f'{count} real-client fences passed; two writes each, no service requests')
