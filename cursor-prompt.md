# Prompt to paste into Cursor (Agent mode)

```
I'm on a Windows computer. I want to turn my website https://jicfilims.tv/ into an iOS app
(movie/series streaming site) using Capacitor. I can't run Xcode here, so the iOS build will
happen on Codemagic (cloud Mac) and be sent to TestFlight.

Please do the following in this empty project folder, running commands in the terminal
yourself and fixing any errors:

1. SETUP
   - Run `npm init -y`.
   - Install: @capacitor/core @capacitor/ios @capacitor/push-notifications
     @capacitor/splash-screen @capacitor/status-bar @capacitor/app, and dev deps
     @capacitor/cli @capacitor/assets.
   - Run `npx cap init "JIC Films" com.jicfilms.app --web-dir=www`.
   - Create www/index.html as a simple branded offline fallback page (dark background,
     color #8C1A1C accent, text "No internet connection. Please reconnect and try again.",
     and a Retry button that reloads https://jicfilims.tv).

2. CAPACITOR CONFIG
   - Create/update capacitor.config.ts so that:
     appId = com.jicfilms.app, appName = "JIC Films", webDir = "www",
     server.url = "https://jicfilims.tv", server.cleartext = false,
     server.allowNavigation = ["jicfilims.tv", "*.jicfilims.tv"],
     ios.contentInset = "always", ios.backgroundColor = "#000000",
     plugins.SplashScreen = { launchShowDuration: 1500, backgroundColor: "#000000" }.

3. iOS PROJECT
   - Run `npx cap add ios` (warnings about Xcode/CocoaPods on Windows are expected; ignore them).
   - In ios/App/App/Info.plist make sure these exist:
     - UIBackgroundModes containing "audio" (so video/audio keeps working)
     - ITSAppUsesNonExemptEncryption = false
   - Do NOT delete the ios/ folder; it must be committed to git.

4. ICONS
   - Create an `assets/` folder and tell me to put a 1024x1024 PNG named icon-only.png
     (no transparency) and splash.png (2732x2732) there.
   - Add an npm script "assets": "capacitor-assets generate --ios".

5. CI FILE
   - Place the provided codemagic.yaml in the project root exactly as given
     (I will paste it / it is already in the folder). Do not change the bundle ID.
   - If ios/App/App.xcworkspace does not exist after `cap add ios` (project uses Swift
     Package Manager), change the build step to use `--project "ios/App/App.xcodeproj"`
     instead of `--workspace`.

6. GIT
   - Create a .gitignore with: node_modules/, .DS_Store, *.log, ios/App/Pods/, ios/App/build/,
     ios/DerivedData/ (but keep the rest of ios/ tracked).
   - Run `git init`, `git add .`, `git commit -m "Initial Capacitor iOS wrapper"`.
   - Do NOT push; tell me the exact commands to create a GitHub repo and push.

7. README
   - Write README.md with these sections: what this project is, how to change the website URL,
     how to regenerate icons, how to run a Codemagic build, how to test in TestFlight, and an
     App Store checklist (In-App Purchase for subscriptions, account deletion inside the app,
     privacy policy URL https://jicfilims.tv/legal, demo reviewer login, licensed content only).

When finished, give me a short summary of every file created and a numbered list of the manual
steps I still have to do (Apple Developer account, App Store Connect app record, Codemagic
API key + integration named "codemagic", replacing APP_STORE_APPLE_ID in codemagic.yaml).
```

---

## Follow-up prompts (use after the first one works)

**Push notifications**
```
Add push notification support to this Capacitor iOS project using @capacitor/push-notifications.
Create a small www/native.js (or inject via the plugin API) that requests permission on first
launch, registers for APNs, and logs the device token. Add the Push Notifications capability
to the iOS project (entitlements file with aps-environment = production). Explain what I must
enable in my Apple Developer account (APNs key) and what my backend must do with the token.
```

**In-App Purchase (needed for subscriptions)**
```
My site sells monthly subscriptions (RWF 3,000-5,000). Apple requires In-App Purchase for
digital subscriptions inside iOS apps. Integrate RevenueCat (@revenuecat/purchases-capacitor)
into this Capacitor project: configure it, add a native paywall flow that opens when the web
page calls a JS bridge function (window.JICApp.openPaywall()), and expose
window.JICApp.isNativeIOS = true so the website can hide its web checkout button inside the
app. Explain the App Store Connect product setup and the backend webhook needed to unlock
access after purchase.
```

**Account deletion**
```
Tell me exactly what the website needs (button + backend endpoint) so users can delete their
account from inside the iOS app, as required by Apple, and write a sample implementation.
```
