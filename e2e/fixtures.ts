import type { APIRequestContext } from '@playwright/test';

// Read the static resource under test; Playwright owns and closes this context.
export function fetchDocResource(request: APIRequestContext, path: string) {
  return request.get(path);
}
