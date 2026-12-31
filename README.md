# Unfold
*Saved for later. Later never came. Until Now.*

React Native (Expo) iOS app that picks one of your saved Substack articles each day, nudges you to read it, and keeps your streak. Share the article link from Safari or the Substack app to save it. 

## Ways to try it
 
| Option | What you need | Effort |
|---|---|---|
| **1. Watch the demo video** | A browser | 2 minutes. See this repo's **Releases** page for the video. |
| **2. Run it in the iOS Simulator** | A Mac with Xcode | About 30 minutes (mostly waiting on the first build). No iPhone or Apple ID needed. |
| **3. Install it on your own iPhone** | A Mac with Xcode, an iPhone, a free Apple ID | About 45 minutes. Same as option 2, plus the iPhone steps. |
 
Options 2 and 3 share the same setup. Jump to [How to set up locally](#how-to-set-up-locally).

## Description


## Features
- 

## Technologies used
- React Native
- Expo
- Expo Router
- TypeScript
- React Native Reanimated
- Xcode - side-loading app to phone
- Google Fonts - expo-font

## Limitations
- iOS only - no Android build has been tested, and some UI (SF Symbols in tab. bar) is iOS-specific, though Material symbol fallbacks are in place.
- Building the app requires a Mac with Xcode
- Pull to refresh doesn't work due to known bug in Expo's `Nativetabs` plus `FlatList` combination; replace dwith manual refresh buttons
- Free tier Apple sideloading expires every 7 days and needs reinstalling via Xcode

## Future Plans
- Google OAuth Sign-in
- TextFlight or App Store release
- Android testing and polish

## How to set up locally
Follow these steps in order. Each step says what you should see when it worked.
 
If you were given a ready-made `.env` file along with this project, put it in the project root and skip **Part 1** and **Step 3** below.

### Prerequisites
Check each one before you start. 
| Requirement | How to check / install |
|---|---|
| A Mac (iOS apps can only be built on macOS) | - |
| **Xcode** (free, from the Mac App Store; needs roughly 15 GB or more of free disk space) | Open it once, accept the license agreement, and let it finish installing components. Then go to **Xcode → Settings → Components** and make sure an iOS Simulator runtime is installed. |
| Xcode command line tools | Run `xcode-select --install` in Terminal (it's fine if it says they're already installed). |
| **Node.js 18 or newer** | Run `node -v`. If missing, install it from [nodejs.org](https://nodejs.org). |
| **CocoaPods** | Run `pod --version`. If missing, run `brew install cocoapods`. |
| A free [Substack](https://substack.com) account | - |
| *For Option 3 only:* an iPhone on iOS 16.4 or newer, a USB cable, and a free Apple ID | - |

### Part 1: Set up the backend
 
### Part 2: Get the code running
 
**1. Clone the project into a folder with no spaces in its path.** Folder names with spaces (like `Coding Projects`) break the iOS build.
 
```bash
cd ~
git clone https://github.com/Nikki7150/after-credits.git
cd after-credits
```
 
**2. Install dependencies.**
 
```bash
npm install
```
 
You should see "added ... packages". Warnings about "vulnerabilities" are fine. Do **not** run `npm audit fix --force`, as it will break the Expo version.

**3. Create your `.env` file.** Copy the example file and fill in the three values from Part 1.
 
```bash
cp .env.example .env
```
 
Then open `.env` and fill it in:
 
```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EXPO_PUBLIC_TMDB_TOKEN=your_tmdb_read_access_token
```
 
No quotes around the values.
 
**4. Generate the native iOS project.**
 
```bash
npx expo prebuild --clean
```
 
You should end with "Finished prebuild" and "Installed CocoaPods". This creates an `ios/` folder. If it says CocoaPods failed to install, run `brew install cocoapods` yourself and run this step again.
 
### Option 2: Run in the iOS Simulator (no iPhone needed)
 
```bash
npx expo run:ios
```
 
The first build takes about 5 to 15 minutes. When it finishes, the iOS Simulator opens on its own with AfterCredits running. You should see the login screen. Tap **Don't have an account? Sign Up** and create an account.
 
Leave the terminal window open while you use the app.
 
### Option 3: Install on your own iPhone
 
Do Part 1 and Part 2 first. Then:
 
**1. Turn on Developer Mode on your iPhone.** Go to **Settings → Privacy & Security**, scroll to the bottom, tap **Developer Mode**, switch it on, and let the phone restart. If you don't see the option yet, plug the phone into your Mac first (Step 3) and try again.
 
**2. Open the project in Xcode.** The file name matches the app name, so check the `ios` folder if this one isn't found.
 
```bash
open ios/AfterCredits.xcworkspace
```
 
Open the `.xcworkspace` file, not the `.xcodeproj` file.
 
**3. Plug your iPhone into your Mac** with a cable, unlock it, and tap **Trust** if it asks.
 
**4. Set up signing.**
1. In Xcode's left sidebar, click the top-level **AfterCredits** project (blue icon).
2. Under **Targets**, select **AfterCredits**, then open the **Signing & Capabilities** tab.
3. Check **Automatically manage signing**.
4. Under **Team**, choose **Add an Account...**, sign in with your Apple ID, then select your **(Personal Team)**.
5. **Change the Bundle Identifier** from `com.nishka150.aftercredits` to something unique, like `com.yourname.aftercredits`. Apple only lets one account own a given identifier, so without this you'll get a "Failed to register bundle identifier" error.
**5. Choose your iPhone as the run destination.** In the toolbar at the top of Xcode, click the device dropdown (it may say "Any iOS Device" or a simulator name) and select your iPhone. The first time, Xcode may spend a few minutes "preparing" the device.
 
**6. Switch to a Release build so the app runs without your computer.** Go to **Product → Scheme → Edit Scheme...**, select **Run** on the left, set **Build Configuration** to **Release**, then click **Close**.
 
**7. Press Run (▶).** The first build takes 5 to 15 minutes. When it finishes, the app installs and opens on your phone.
 
**8. Trust the app if it won't open.** If you see "Untrusted Developer", go to **Settings → General → VPN & Device Management**, tap your Apple ID under "Developer App", and tap **Trust**.
 
**The app stops opening after 7 days.** That is a limit on free Apple IDs. To renew it, plug your phone back in, open the workspace in Xcode, and press Run again.
 
---

#### First-time native build
The app uses native modules (Reanimated, image picker, custom fonts) that require a development build rather than the standard Expo GO app:
```bash
npx expo prebuild --clean
npx expo run:ios
```
This generates the `ios/` folder and builds/installs the app via Xcode. You'll need to select a development team under **Signing & Capabilities** in Xcode the first time you build for a physical device. 

## Notes
- `NativeTabs` (`expo-router/unstable-native-tabs`) is an experimental APO and only renders on iOS/Android - there's no web fallback for the tab bar.
- To run a standalone build that doesn't need Metro/your computer running, build with `npx expo run:ios --configuration Release`.
- With a free Apple Id (no paid Apple developer account), an installed build expires after 7 days and needs to be reinstalled onto your physical device via Xcode.
- if you have any questions or trouble with setup, do text me on slack or by email so I can help since I may have had the same problem before. 


<img width="523" height="749" alt="Unfold - Hackclub Zine" src="https://github.com/user-attachments/assets/190eee5b-f879-4fb8-b2e3-85d23a45d4b9" />
