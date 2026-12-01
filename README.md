# JIC Films iOS

This repository is a [Capacitor](https://capacitorjs.com/) iOS shell for [https://jicfilims.tv](https://jicfilims.tv). The app loads the live website. `www/index.html` is only an offline fallback (dark screen, brand accent `#8C1A1C`, and a Retry button that opens the site again).

The iOS project is built on Codemagic (a cloud Mac) and uploaded to TestFlight. You do not need Xcode on Windows. The `ios/` folder is part of this repo so Codemagic can build it. CocoaPods (`ios/App/Pods/`) is not committed; Codemagic installs pods during `npx cap sync ios`.

This project uses Capacitor 7 and TypeScript 5.8 so it runs on Node 20, which is what `codemagic.yaml` requests. Capacitor 8 needs Node 22 and Capacitor 9 needs Node 24.

## Change the website URL

Edit `server.url` in `capacitor.config.ts`:

```ts
server: {
  url: 'https://jicfilims.tv',
  cleartext: false,
  allowNavigation: ['jicfilims.tv', '*.jicfilims.tv'],
},
```

Keep `allowNavigation` in sync with the hostname so in-app links stay inside the WebView. Then commit and push. The next Codemagic build runs `npx cap sync ios`, which copies this config into the iOS app.

## Regenerate icons

1. Put these files in `assets/` (replace the placeholders when you have final art):
   - `assets/icon-only.png` — 1024×1024 PNG, **no transparency**
   - `assets/splash.png` — 2732×2732 PNG
2. From the project root, run:

```bash
npm run assets
```

That runs `capacitor-assets generate --ios` and writes the App Icon and splash images into `ios/`. Commit the generated files under `ios/` and push so the next build picks them up.

## Run a Codemagic build

1. Push this repo to GitHub (commands are in the setup notes you were given; do not force-push).
2. In [Codemagic](https://codemagic.io), add the GitHub repository.
3. Add an App Store Connect API key integration and name it exactly `codemagic`. The workflow in `codemagic.yaml` looks up that name.
4. In `codemagic.yaml`, replace `APP_STORE_APPLE_ID` with the numeric Apple ID from App Store Connect (App Information). The bundle ID stays `com.jicfilms.app`.
5. Start the **JIC Films iOS** workflow (`ios-capacitor`). It installs dependencies, syncs Capacitor, signs with the App Store profile, bumps the build number, builds an IPA, and submits it to TestFlight.

`codemagic.yaml` builds with `--workspace "ios/App/App.xcworkspace"`. That workspace is created on the Mac by CocoaPods during `npx cap sync ios`. It is not in the repo because CocoaPods is not installed on Windows.

## Test in TestFlight

1. Wait until Codemagic shows the App Store Connect publish step as successful. Processing on Apple’s side can take several more minutes.
2. Open [App Store Connect](https://appstoreconnect.apple.com) → your app → TestFlight.
3. When the build finishes processing, add yourself (and any testers) under Internal Testing. Internal testers must be App Store Connect users.
4. Install TestFlight on an iPhone, accept the invite, and install **JIC Films**.
5. Confirm the site loads, video/audio continues with the app in the background, the splash is black, and airplane mode shows the offline page with a working Retry button.

## App Store checklist

Apple reviews this as a native app even though the UI is the website. Before you submit for review:

- **In-App Purchase for subscriptions.** Digital subscriptions (including the site’s monthly plans) must be sold with Apple In-App Purchase inside the iOS app. A web checkout button inside the app is a common rejection. Plan on StoreKit (often via RevenueCat) and a backend that unlocks the account after Apple confirms the purchase.
- **Account deletion inside the app.** If users can create an account, the app must offer a way to delete that account, not only to deactivate it. Put the control in the website’s account settings so it is reachable in the WebView, and make the backend actually delete or permanently anonymize the user and their personal data.
- **Privacy policy URL.** Use [https://jicfilims.tv/legal](https://jicfilims.tv/legal) in App Store Connect (App Privacy / Privacy Policy URL) and keep that page accurate for account data, playback, and any analytics or push tokens you collect.
- **Demo reviewer login.** In App Review Information, give Apple a working username and password (and note any subscription state the account needs) so the reviewer can play content without paying or signing up.
- **Licensed content only.** The catalog in the app must be content you have the rights to stream. Apple rejects apps that appear to offer unlicensed movies or series.
