import { defineConfig } from '@playwright/test'

/*
 * The same suite in the three engines people browse with: Chrome (Blink), Firefox (Gecko) and WebKit, the engine
 * behind Safari. Playwright's WebKit is a build of the engine, not Safari itself, so iPhone-only behaviour still needs
 * a real device. `npx playwright test --project=chrome` runs one engine.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  workers: 2,
  reporter: 'list',
  use: { baseURL: 'http://localhost:3100', viewport: { width: 1440, height: 900 } },
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: { command: 'npx next start -p 3100', url: 'http://localhost:3100', reuseExistingServer: false },
})
