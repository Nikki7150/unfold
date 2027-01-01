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
I have been wanting to read more Substack articles ever since I found one amazing enlightening article a few months back. But I never seem to be motivated enough to open the app and read it. And then i forget about it, as per usual, and I just never read it even though i had saved it so I could actually read it becasue I had thought it was an interesting topic. 

So to solve this issue for myself, as I do with other inconveniences in my life, I thought making an app around it would help me. So I went down a rabbit hole, tryingto find a Substack API I could use. But, obviously, they did not have an API, which sent me down another rabbit hole to try and find another method. I found a promising method on Reddit, but then when I introduced it to my brainstorm session Claude for this idea, I realized that it needed a substack website open on your device to do stuff. And obviously, i did not like that. 

After more brainstorming and research, I found out that Substack allows articles to be shared to other apps and that share sheet includes the title and the link. That became the main focus point around which I brainstormed more. After which I decided that I would scrape the html of the article that is shared to my app and find the full article, maybe an author, and the image / cover of the article, if it had one. 

Then I started learning how to properly scrape the html and find exactly what I need. Then I learnt a way to clean the url since it was too long, filled with characters and numbers. I also learned, along the way, that sometimes, you wouldn't get the entire title of the article. So then, after many iterations, I found the code to get the exact title and also get the cover url. 

That was the main app basically done. The main funtionality was entirely this part. To save, show, and produce the article details. After this main part, I learnt how to use the share sheet and connect it to my app and show the details we cleaned up earlier and then save it locally on the device instead of going through the process of saving into a separate database. 

And that finished half the main app. Then I learnt how to use the in-app browser, which is very helpful by the way, and how to set up a check up at the end after exiting that browser so the user could save a little note and mark as read. Pretty simple stuff. Which then lead to streak logic. I brainstormed and searched up some streak logic and also a streak freeze logic that would actually work. 

After that, it was a matter of setting up the streak and connect it to a svg animated fireballs, for UI purposes. And that again led to more UI iterations and bringing the app together with little details, like the moving fire, the article "files" with a paper in them to show that its not read, some more svg stuff for the blobs background and learning how to incorporate the iOS glass effect for my buttons and such.

I had a lot of fun with a lot of these iterations, though they took a lot of tries to figure out and a lot more brainstorming than I am used to but I thought it was fun. I especially had fun with the UI part, thats always my favorite becasue I decide the entire vibe of the app and then according to that, draw the app icon that suits the vibe and the palette. I hope you have an amazing time going through this app. I think its pretty simple but there are still a lot of guidelines below and in the actual app. Ok bye!

## Features
- Save from Share sheet - share the article from Safari or Substack app and Unfold adds it to your collections. 
- One pick a day - Unfold chooses an unread article at random and it stays on your pick all day, and articles you skipped sit out for a few days before coming back to be picked.
- Read in app - using in-app browser. When you close it, you can mark the article as read and leave a short note. If you haven't finished reading, you can click Not yet and read later.
- Streak with a weekly freeze - One missed day per week is forgiven, and your longest streak is tracked.
- Daily reminder - a local notification at the time you choose, with no server involved. you can change the time or turn reminders on from the Profile tab.
- Library of folders - Every article is a folder card with its cover image, and a paper sticking out of the tab marks the unread ones. Filter by All, Unread, Read, and Notes, tap a tab to read or edit your note, and long press to remove an unread article.
- Profile - Your current and longest streak, how many articles you've read and have waiting, your latest note, your reminder time, and how many freezes you have left.
- First-run intro - A three-step walkthrough on how to add articles and set up reminders, which you can replay from the Library by clicking the question mark.
- Private by design - No account and no backend. Everything is stored on your device.

## Technologies used
- React Native
- Expo
- Expo Router
- TypeScript
- React Native Reanimated
- Xcode - side-loading app to phone
- Google Fonts - expo-font
- Zustand
- expo-share-intent
- expo-notifications
- react-native-svg
- expo-glass-effect
- AsyncStorage
- date-fns

## Limitations
- iOS only - no Android build has been tested, and some UI (SF Symbols in tab. bar) is iOS-specific.
- Building the app requires a Mac with Xcode
- Free tier Apple sideloading expires every 7 days and needs reinstalling via Xcode

## Future Plans
- TestFlight or App Store release
- Android testing and polish
- A notes list
- Backup / export

## How to set up locally
Unfold keeps everything on your device, so there is **no backend, no account, and no `.env` file** to set up. Follow these steps in order. Each step says what you should do when it worked. 

### Prerequisites
Check each one before you start. 
| Requirement | How to check / install |
|---|---|
| A Mac (iOS apps can only be built on macOS) | - |
| **Xcode** (free, from the Mac App Store; needs roughly 15 GB or more of free disk space) | Open it once, accept the license agreement, and let it finish installing components. Then go to **Xcode → Settings → Components** and make sure an iOS Simulator runtime is installed. |
| Xcode command line tools | Run `xcode-select --install` in Terminal (it's fine if it says they're already installed). |
| **Node.js 20 or newer** | Run `node -v`. If missing, install it from [nodejs.org](https://nodejs.org). |
| **CocoaPods** | Run `pod --version`. If missing, run `brew install cocoapods`. |
| Some Substack articles to save (optional: the Substack iOS app) | Any public Substack post link works, and you don't need a Substack login to Unfold itself. Safari works for sharing too |
| *For Option 3 only:* an iPhone on iOS 17 or newer, a USB cable, and a free Apple ID | - |

### Part 1: Get the code ready
 
**1. Clone the project into a folder with no spaces in its path.** Folder names with spaces (like `Coding Projects`) break the iOS build.
 
```bash
cd ~
git clone https://github.com/Nikki7150/unfold.git
cd unfold
```
 
**2. Install dependencies.**
 
```bash
npm install
```
 
You should see "added ... packages". Warnings about "vulnerabilities" are fine. Do **not** run `npm audit fix --force`, as it will break the Expo version.

**3. (Option 3 only) Choose your own bundle identifier.** Open `app.json`, find this line and change it to something unique, like `com.youname.unfold`:

```json
"bundleIdentifier": "com.nishka.unfold"
```

Apple only lets one account own a given identifier, so without this you'll get a "Failed to register bundle identifier" error: Change it here and. **not** in Xcode: the share extension and its App Group are generated from this value. Skip this step if you are only using the Simulator.
 
**4. Generate the native iOS project.**
 
```bash
npx expo prebuild --clean
```
 
You should end with "Finished prebuild" and "Installed CocoaPods". This creates an `ios/` folder (it's generated, so it isn't committed). If it says CocoaPods failed to install, run `brew install cocoapods` yourself and run this step again.
 
### Option 2: Run in the iOS Simulator (no iPhone needed)
 
```bash
npx expo run:ios
```
 
The first build takes about 5 to 15 minutes. When it finishes, the iOS Simulator opens on its own with Unfold running. You should see the short intro. Step through it, and on the last step, tap **Turn on Reminders** and choose **Allow** (or tap **Not now**).
 
Leave the terminal window open while you use the app.

**Save your first article**
1. In the Simulator, open **Safari** and go to any Substack article.
2. Tap the **Share** button, scroll the row of apps to the end, tap **More**, and turn on **Unfold**. (You only need to do this once.)
3. Choose **Unfold**, check the title and image, and tap **Add to Collection**.
4. Open Unfold and tap **Pick today's read** on the Home screen.

The Simulator is the easiest way to try the share sheet, but it can't show a real push of your daily reminder at a fixed hour. To see a reminder fire, set the time a couple of minutes ahead on the **Profile** tab and send the app to the background (Cmd+Shift+H).

To open the app again later, run `npx expo start` and press `i`. You only need `npx expo run:ios` again after changing the native code or `app.json`.
 
### Option 3: Install on your own iPhone
 
Do Part 1 first. Then:
 
**1. Turn on Developer Mode on your iPhone.** Go to **Settings → Privacy & Security**, scroll to the bottom, tap **Developer Mode**, switch it on, and let the phone restart. If you don't see the option yet, plug the phone into your Mac first (Step 3) and try again.
 
**2. Open the project in Xcode.** The file name matches the app name, so check the `ios` folder if this one isn't found.
 
```bash
open ios/Unfold.xcworkspace
```
 
Open the `.xcworkspace` file, not the `.xcodeproj` file.
 
**3. Plug your iPhone into your Mac** with a cable, unlock it, and tap **Trust** if it asks.
 
**4. Set up signing.**
1. In Xcode's left sidebar, click the top-level **Unfold** project (blue icon).
2. Under **Targets**, select **Unfold**, then open the **Signing & Capabilities** tab.
3. Check **All** (not just Debug or Release) at the top of the tab.
4. Under **Team**, choose **Add an Account...**, sign in with your Apple ID, then select your **(Personal Team)**.
5. Repeat steps 2 to 5 for the **ShareExtension** target, using the same team.
**5. Turn off User Script Sandboxing.** With newer versions of Xcode, builds can fail with "Operation not permitted" without this. For **both** targets, open the **Build Settings** tab, search for `User Script Sandboxing`, and set it to **No**. (Running `prebuild` again resets this, so repeat it if you do.)
 
**6. Build and install a Release version** so the app runs without your computer:

```bash
npx expo run:ios --device --configuration Release
```

Choose your iPhone when it asks. The first build takes 5 to 15 minutes. When it finishes, the app installs and opens on your phone. (You can also do this in Xcode: **Product → Scheme → Edit Scheme...**, select **Run**, set **Build Configuration** to **Release**, then press Run.)
 
**7. Trust the app if it won't open.** If you see "Untrusted Developer", go to **Settings → General → VPN & Device Management**, tap your Apple ID under "Developer App", and tap **Trust**.
 
**8. Add Unfold to your share sheet.** Open a Substack article int he Substack app or Safari, tap **Share**, scroll to the end of the row, tap **More**, and turn on **Unfold**.
 
**The app stops opening after 7 days.** That is a limit on free Apple IDs. To renew it, plug your phone back in, and run the command from step 6 again.
 
---

### Troubleshooting
 
| What you see | What to do |
|---|---|
| `Signing for "Unfold" requires a development team` | Set the Team on **both** the `Unfold` and `ShareExtension` targets, using the **All** tab (Option 3, Step 4). |
| `Failed to register bundle identifier` | Change `bundleIdentifier` in `app.json` to something unique and run `npx expo prebuild --clean` again. |
| `Operation not permitted`, or a `[CP] Copy Pods Resources` / `Copy XCFrameworks` script fails | Set **User Script Sandboxing** to **No** on both targets (Option 3, Step 5). |
| `ld: framework 'React' not found`, or an error about a missing `reactnative-core` tarball | Reinstall the pods: `rm -rf ios/build ios/Pods ios/Podfile.lock && cd ios && pod install && cd ..`. Then clear Xcode's cache with `rm -rf ~/Library/Developer/Xcode/DerivedData/Unfold-*` and build again. |
| `No script URL provided` | A Debug build needs the dev server. Run `npx expo start`, or install a Release build instead (Option 3, Step 6). |
| `Untrusted Developer` | **Settings → General → VPN & Device Management → Trust** (Option 3, Step 7). |
| Unfold isn't in the Share sheet | Scroll to the end of the row, tap **More**, and turn on **Unfold**. |
| No daily reminder arrives | Open the **Profile** tab. If it says reminders are off, tap the button to turn them on (or open Settings if they are blocked). |
| The app won't open after about a week | The free Apple ID signing expired. Run the Step 6 command again with your phone plugged in. |

#### First-time native build
The app uses native modules (Reanimated, image picker, custom fonts) that require a development build rather than the standard Expo GO app:
```bash
npx expo prebuild --clean
npx expo run:ios
```
This generates the `ios/` folder and builds/installs the app via Xcode. You'll need to select a development team under **Signing & Capabilities** in Xcode the first time you build for a physical device. 

## Notes
- `NativeTabs` (`expo-router/native-tabs`) is an experimental API and only renders on iOS/Android - there's no web fallback for the tab bar.
- To run a standalone build that doesn't need Metro/your computer running, build with `npx expo run:ios --configuration Release`.
- With a free Apple Id (no paid Apple developer account), an installed build expires after 7 days and needs to be reinstalled onto your physical device via Xcode.
- if you have any questions or trouble with setup, do text me on slack or by email so I can help since I may have had the same problem before. 


<img width="523" height="749" alt="Unfold - Hackclub Zine" src="https://github.com/user-attachments/assets/190eee5b-f879-4fb8-b2e3-85d23a45d4b9" />
