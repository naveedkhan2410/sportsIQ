# SportsIQ

Sports quiz game. Android first, iOS later. Expo SDK 58, React Native, TypeScript. Requirements are in `docs/requirements.docx`; the product rules below override it where they differ.

## After every code change

1. Add tests for new behaviour and update tests for changed behaviour. A bug fix needs a test that fails without the fix.
2. Run `npm run typecheck` and `npm test`. Both must pass.
3. If the change affects screens, navigation, the quiz, saving or dependencies, also run `npm run test:flow`.
4. Report the results. Never delete, skip or weaken a test just to make it pass; if a test is wrong, say why before changing it.

## Commands

- `npm start`: dev server. The user's phone connects with `npm start -- --tunnel` (no USB, camera, emulator or shared network).
- `npm run typecheck`
- `npm test`: Jest. One file: `npx jest --runInBand tests/screens/game`
- `npm run test:flow`: builds the web version, then plays both sports in hidden Edge or Chrome
- `npx expo install <package>`: adds a package at the version this SDK needs. Don't use `npm install <package>`.

The user's PC has about 4 GB of RAM. Run bundling and tests one at a time and keep `--max-workers 1` and `--runInBand`, or they run out of memory. In the user's PowerShell, scripts are blocked: give them `npm.cmd` and `npx.cmd`.

## Structure

- `src/App.tsx`: moves between screens and holds the current game. Change screens with `goTo`, which also cancels questions still loading.
- `src/screens/`: one file per screen
- `src/components/ui/`: reusable parts. `src/components/scenes/`: sport artwork and play animations
- `src/game/quiz.ts`: quiz rules, with no React code
- `src/data/`: sports, categories, difficulty levels, sample questions
- `src/services/`: loading questions and saving the player. Supabase goes here; screens never call it directly.
- `tests/unit`, `tests/screens`, `tests/flow`

To add a sport, follow the comment at the top of `src/data/catalog.ts`.

## Product rules

- A quiz is 5 questions with 30 seconds for the whole quiz. Unanswered questions count as wrong. The clock pauses while an answer is shown.
- Stars per correct answer: Easy 1, Medium 2, High 3. They unlock nothing yet; keep that open.
- No login. Ask for a name once, just before the first quiz, never on the first screen.
- Players can change sport, category or difficulty at any time.
- Planned: 50 new questions per category per day from a free LLM, checked by a second, different LLM, stored in Supabase.
- Undecided, ask the user before building: unique names, and keeping stars after a reinstall or phone change. Settle this before a shared leaderboard goes live.

## Safety

- The GitHub repository is public. Never commit keys. `.env` files are ignored.
- `EXPO_PUBLIC_*` values are readable by anyone with the app: only the Supabase URL and publishable key may go there. LLM keys and the Supabase secret key stay in Supabase.
- A failed read of the saved player must never lead to saving over it.
- Don't use official league logos or player photos.

## Design

It should feel like playing a game and stay easy on the eyes. Each question is one play: a penalty in football, a delivery in cricket. Use the colours and fonts in `src/theme.ts`, large touch targets and plain wording, and respect the phone's reduced-motion setting.
