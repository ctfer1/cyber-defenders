# Cyber Defenders

A local-first online safety learning game for children aged 9–13. Built with React, TypeScript, Vite and React Three Fiber.

**Live app:** https://cyber-defenders-three.vercel.app  
**Source:** https://github.com/ctfer1/cyber-defenders

## Run

```sh
npm install
npm run dev
```

Open the address Vite prints in the terminal. For an accessibility-friendly lightweight experience, choose **2D mode** in Settings. This is selected automatically when WebGL is unavailable or the device appears to be lower powered.

## Checks

```sh
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

The end-to-end test completes all three activities in Chromium, checks retry behavior, keyboard-only controls, mobile overflow, progress reset and badge persistence, and fails on browser console errors.

## Production

```sh
npm run build
npm run preview
```

Progress and preferences are saved only in this browser's local storage. No analytics, accounts, external requests or tracking are used. Use **Settings → Reset all progress** to clear saved data.
