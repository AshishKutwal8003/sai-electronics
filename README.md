# Shree Sai Electronics

Website for Shree Sai Electronics, built with React, TypeScript, and Vite. The production build is a static site and can be deployed to Vercel.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

The app currently uses the Shree Sai Firebase project by default. To point it at another Firebase project, copy `.env.example` to `.env.local` and fill in the `VITE_FIREBASE_*` values from that project's Firebase web app settings. These values are embedded in the browser bundle, so protect data with Firebase Authentication and Firestore security rules; do not put server secrets in `VITE_*` variables.

## Build

```sh
npm run build
npm run preview
```

Vite outputs the static site to `dist/`. `vercel.json` routes app paths back to `index.html` for client-side navigation.

## Deploy to Vercel

Import the GitHub repository into Vercel and use these project settings:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

If using a different Firebase project, add its `VITE_FIREBASE_*` values under **Project Settings → Environment Variables** in Vercel, then redeploy. Also add the deployed domain to Firebase Authentication's authorized domains and configure Firestore rules for the app.

To publish the Firestore security rules for the default project, run `firebase deploy --only firestore:rules` from the project root after signing in to the Firebase CLI.
