![izzybit: Apps by Israel Dryer](branding/social/github-preview-1280x640.png)

# IzzyBit

The home page for my personal apps at [izzybit.com](https://izzybit.com). It works as a website or as an installed app (PWA), with layouts for phone, tablet and desktop.

## Apps

| App | What it does | Code |
|---|---|---|
| [Catan Dice](https://catan.izzybit.com) | Dice roller and stats tracker for Catan | [catan-dice](https://github.com/israel-dryer/catan-dice) |
| [Greed](https://greed.izzybit.com) | Score tracker for the Greed dice game | [greed](https://github.com/israel-dryer/greed) |
| [Flip 7](https://flipseven.izzybit.com) | Score tracker for the Flip 7 card game | [flip-seven](https://github.com/israel-dryer/flip-seven) |
| [Steps](https://steps.izzybit.com) | Log your daily steps and see your trends | [step-tracker](https://github.com/israel-dryer/step-tracker) |

Each app has its own repo and is hosted separately. This one only links to them.

## Run it locally

Built with Angular 20 and Ionic 8.

```bash
npm install
npm start        # http://localhost:4200
npm run build    # production build in www/
npm run lint
```

## Add an app

1. Put a square 512px icon in `src/assets/launcher-icons/`.
2. Add an entry to `src/app/home/apps.ts`. Apps appear in the order they are listed.

## Deploy

```bash
npm run deploy          # patch release
npm run deploy:minor
npm run deploy:major
```

Each command raises the version number, builds, and deploys to Firebase Hosting. You need the [Firebase CLI](https://firebase.google.com/docs/cli) and access to the project. The Firebase project ID is still `tallypad-48a1a`, from the site's earlier name.

## Branding

Logos, social images, colors and usage notes are in [`branding/`](branding/README.md).
