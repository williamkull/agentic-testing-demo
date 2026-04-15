# Playwright tests

Loop 1's Test Script Generator writes generated specs here. `smoke.spec.ts` is
a hand-authored sanity check and must stay green on `main`.

Run `npm run dev` in a separate terminal before `npx playwright test` — the
config intentionally does **not** auto-start the dev server (see
`playwright.config.ts`).
