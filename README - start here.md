# Dinner Plan app – start here

This folder is the home for everything in the Dinner Plan project. Read this first.

## What the app is

Dinner Plan is a free web app for the Pierce family (Selina and Harrison). It runs from the iPhone Home Screen. You pick dinners from your Pinterest boards, plan a week or a month, and send the plan to the Skylight display through a Google Calendar called "Dinners."

You'll open it about once a week to plan. Day to day, Skylight is where you see the meals, so keep features light.

**New features are paused as of December 11, 2026.** Park new ideas in the tracker's backlog unless Selina says to start building again.

## Files

| File | What it is |
|---|---|
| `index.html` | **The app.** This is the file that goes on GitHub. |
| `privacy.html` | Privacy page. Pinterest's app review links to it. |
| `icon.svg`, `apple-touch-icon.png` | App icon |
| `tracker.html` | Copy of the project tracker. The live tracker is the Claude artifact `food-app-project-tracker`. |
| `recipe-reader.gs` + `recipe-reader-setup.md` | Free Google Apps Script that pulls ingredients from recipe pages for the grocery list |
| `reel-share-button-setup.md` | The iPhone share shortcut that sends reels to the reel ideas sheet |
| `privacy-policy.md` | Text version of the privacy page |
| `mockup-blue.html` | The design concept the current look is based on |

## Where things live

- **App on the web:** https://sfpierce19.github.io/dinner-plan/ (GitHub repo `sfpierce19/dinner-plan`). To update it, upload `index.html` in the repo with Add file → Upload files.
- **Google account:** sfpierce19. It owns the Dinners calendar, the Google Cloud project "Dinner Plan" and the recipe reader.
  - The app's sign-in uses the OAuth web client ending in `…apps.googleusercontent.com`. The full ID is in `index.html`; it isn't a secret.
  - Redirect link: `https://sfpierce19.github.io/dinner-plan/`.
  - Test users: Selina and Harrison.
- **Saved plan:** a Google Sheet called "Dinner Plan data," created by the app on first sign-in. Harrison gets an invite link from Settings → Google.
- **Reel ideas:** a Google Form, "Dinner reel ideas," feeds a responses sheet. The iPhone shortcut sends the link and who shared it. The app reads the sheet and can delete rows from it.
- **Pinterest:** account lilfishy632 (business). The developer app is submitted for Trial access, reading her own boards only, and is waiting on Pinterest. Until it's approved, the app shows sample pins.
- **Skylight:** shows the Google "Dinners" calendar. The app's Send to Skylight button writes all-day events to it.

## Family rules built in (all editable in Settings)

- **Tuesday:** Taco Tuesday (tacos, taco bowls or taco salad)
- **Friday:** Pizza night (Ooni at home or pizza out)
- **Sunday:** Big meal with leftovers for lunches, plus a meal-prep list (overnight oats, lunches for the week)

## Next steps for Selina

1. Upload `index.html` to the GitHub repo.
2. Sign in with Google (sfpierce19) in the app.
3. Share the "Dinner Plan data" sheet and the Dinners calendar with Harrison, then send him the invite link.
4. Add the app to both iPhone Home Screens.
5. When Pinterest approves the app, connect the real boards.

No passwords or secret keys are kept in this folder. Keep it that way.
