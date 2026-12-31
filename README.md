# sportsIQ

A sports quiz game for Android (iOS later), built with Expo and React Native.
This version has no database: questions are samples stored in the app.

## Test on your phone (no USB cable)

You need Node 24 on the PC and Expo Go for **SDK 58** on the phone.

1. On the phone, open https://expo.dev/go and install Expo Go for SDK 58.
2. On the PC, open a **new** terminal in this folder and check that `node --version` prints v24 or later.
3. Run `npm install` (first time only), then start the app one of these ways:
   - Phone and PC on the same network: `npm start`
   - Different networks, or the phone can't connect: run `npx expo login` once (free Expo account), then `npm start -- --tunnel`.
     This gives the PC's dev server a public internet address while it runs.
4. In Expo Go, tap "Scan QR code" and scan the code in the terminal. The first load takes a minute or more.

Saved code changes appear on the phone by themselves. Press Ctrl+C in the terminal to stop.

`npm start` uses one worker because bundling runs out of memory on PCs with about 4 GB of RAM.

## Checks

    npm run typecheck    coding mistakes
    npm test             rules, questions, screens and failure cases
    npm run test:flow    plays both sports in a hidden Edge or Chrome window

In PowerShell, use `npm.cmd` in place of `npm` if scripts are blocked.

## Where things are

    index.ts              starts the app
    docs/                 requirements
    assets/               app icons
    src/App.tsx           moves between screens and holds the current game
    src/screens/          one file per screen
    src/components/ui/    reusable parts: buttons, header, stars, score markers
    src/components/scenes/  sport artwork and the play animations
    src/game/             quiz rules, with no interface code
    src/data/             sports, categories, teams, difficulty levels, sample questions
    src/services/         loading questions and saving the player (Supabase goes here)
    src/theme.ts          colours and fonts
    tests/                automated tests
