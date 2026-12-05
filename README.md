# Quarantine, don't rerun

A Playwright sample of a release gate. Two checkout tests stay on the gate. One coupon test is quarantined. Nothing is retried.

The argument is in [Quarantine, don't rerun](https://farhankamalkhan.web.app/blog/quarantine-dont-rerun.html). This repo is the small public version of that rule. It is not a client suite.

The coupon test fails because the page never applies a coupon. That failure is off the gate, still named, and still run. The list, the owner, and the review date are in [quarantine.md](quarantine.md).

## Run

```bash
npm install
npx playwright install chromium
npm run gate
```

`npm run gate` is what CI runs. It excludes `@quarantine` and it should pass.

`npm run quarantine` runs only the quarantined test. It fails, and it should. CI records that output and does not fail the workflow on it.

`npm test` runs both. You will see one failure. That failure is the point.

## What this refuses

`retries` is `0` in `playwright.config.js`. Adding a retry so the coupon test goes green would put it back in the habit the essay is about: a red run becomes something you wait out, and a real defect leaves with the same green badge.
