# LovelyTabs

**v1.5.0**

A Chrome new-tab page that replaces the default Google page with a full-screen video or picture background, a frosted-glass search bar with live suggestions, a clock, a small cat that walks around the page, and an authenticator for your two-factor codes.

No build tools. No account. No tracking. You download the folder, point Chrome at it, and it works.

**[Download the latest release →](https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest)**

---

## Read this first

> **Chrome only.**
> This is a Chrome extension. It was built and tested on **Google Chrome on Windows** and nothing else. It may work on other Chromium browsers such as Edge, Brave or Opera, but that has not been tested and is not supported. It will **not** work on Firefox or Safari — those browsers use a different extension system.

> **Chrome reads the folder live, every time you open a tab.**
> Do not keep this folder in `Downloads`. Do not put it on a USB stick or in a folder you plan to clean out. If you move, rename or delete the folder after installing, the extension breaks and your new tab goes blank.
>
> Put it somewhere permanent and boring first, for example:
>
> - `C:\Users\<your-name>\Documents\LovelyTabs`
> - `C:\Users\<your-name>\Projects\LovelyTabs`
> - `D:\Apps\LovelyTabs`
>
> Then install from that location and leave it there.

> **This is an unpacked extension, not a store install.**
> Chrome will show a "Developer mode" warning and may offer to turn the extension off each time it starts. That is normal for extensions that are not in the Chrome Web Store. If Chrome asks, choose **Keep**.

---

## What's new in 1.5.0

- Renamed from MotionTabs to **LovelyTabs**.
- **Search bar toggle** — turn the glass pill off entirely when you just want the background and clock.
- **Clock** — on/off, size, seconds, 12/24-hour, four styles (solid, gradient, liquid, frozen), custom colours, and a free drag position.
- **Authenticator** — TOTP and HOTP codes, 15/30/60-second periods, import, export, QR scan from a screenshot, copy to clipboard, and an optional password lock.
- **Oneko cat** — a sprite cat that follows the pointer, walks around the search bar instead of under it, parks on the bar's edge when the pointer is on the bar, naps on a strip that scales with the bar, sits when paused, and can be picked up and tossed. 24 coats plus a custom sprite slot.
- **Custom fonts and cursors** — load a font file or an animated cursor and apply it across the whole page.
- **Settings keybind** — open the panel with a keyboard combination instead of the edge handle.
- **First-run tutorial** and one-click resets for look, clock, cat and text.
- **MIT license.**

---

## What it does

| | |
|---|---|
| **Background** | A looping video, a still picture, a solid colour or a gradient — your choice. |
| **Search bar** | A glass pill that searches Google, with live suggestions as you type. Width, blur, opacity, colour and four styles. Can be switched off. |
| **Clock** | A large clock you can style, colour and place anywhere on the page. |
| **Oneko** | A sprite cat that lives on the new tab, follows your pointer, walks around the search bar, naps on top of it and can be tossed. Can be switched off. |
| **Authenticator** | Your TOTP and HOTP codes, generated locally, behind a shield icon in the settings panel. |
| **Settings** | Slide-out panel: theme, bar width, animation, blur, dim, background, clock, cat, custom media, fonts, cursors, keybind. |
| **Your own media** | Replace the background image and video with your own files. They stay on your computer. |
| **Two themes** | Dark and light, both drawn to match the frosted glass. |

Everything saves automatically. Close the tab, open a new one, your settings are still there.

---

## Install

You do not need to know how to code. You need about two minutes.

### Step 1 — Download and unzip

Open the **[latest release](https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest)** and download the **`LovelyTabs-v1.5.0.zip`** file from the **Assets** list at the bottom of the release notes.

1. Find the ZIP in your `Downloads` folder.
2. Right-click it → **Extract All…** → **Extract**.
3. You now have a folder called **`LovelyTabs`**.
4. Move that folder somewhere permanent before installing — not `Downloads` (see the warning above).

**Prefer git?** Run `git clone https://github.com/MRXXXGMRYT/LovelyTabs.git` and use the folder it creates.

Either way, the folder you install from must have `manifest.json` directly inside it — not another folder deeper.

### Step 2 — Open Chrome's extension page

Type this into Chrome's address bar and press Enter:

```
chrome://extensions
```

### Step 3 — Turn on Developer mode

Flip the **Developer mode** switch in the top-right corner of that page. Three new buttons appear.

### Step 4 — Load the folder

Click **Load unpacked**. A file picker opens. Select the **LovelyTabs** folder itself — the one with `manifest.json` inside it — and click **Select Folder**.

LovelyTabs appears in the list, switched on.

### Step 5 — Open a new tab

Press `Ctrl + T`. That is it. The new tab is yours.

> If you see the old Google page instead, make sure LovelyTabs is switched **on** in `chrome://extensions`, then open a brand-new tab. Tabs that were already open keep the old page.

---

## First run

The first time the page opens, a short tutorial points at the right edge of the screen and shows the settings keybind.

Two ways in, either one works:

- **The right edge.** Move the pointer to the last **46 pixels** of the window, right edge, and hold it still for **two seconds**. A small `<` handle slides out. Click it.
- **The keybind.** `Ctrl + Shift + L` opens and closes the panel immediately. You can record a different combination in **Advance settings → Settings keybind**.

Clicking anywhere outside the panel closes it. Inside a sub-panel, one outside click steps back to the main panel, and the next closes it. The panel header holds a **shield** button that opens the authenticator.

> The tutorial can be shown again from **Advance settings → Show the settings tutorial again**.

---

## Settings

### Look

| Setting | What it does |
|---|---|
| **Theme** | Dark or Light. Changes the glass, the text and the settings panel — never the search bar, which keeps its own colours. |
| **Search bar** | Turns the glass pill on or off. When off, `/` no longer focuses the bar. |
| **Animation** | On: the video background loops. Off: the video is unloaded and a still picture is shown instead, which saves memory. |
| **Dim** | Darkens the background so the clock and search bar stay readable over a bright picture. |
| **Background** | White, Black, or **Custom color** for any colour or gradient. |

**Custom color** opens a colour picker: a solid colour or a two-stop gradient, a hue and brightness square, a hex box, eight presets, a screen eyedropper on Chrome versions that support it, and an angle dial for gradients.

**Advance settings** lets you swap the shipped picture and video for your own:

- **Image** — PNG, JPG, WebP or SVG.
- **Video** — MP4, GIF or APNG. GIF and APNG play as images; only MP4 uses the video decoder.

Click **Replace**, pick a file, and it changes immediately. Your file is copied into the extension's own storage, so it keeps working after a restart.

### Search bar

Open it with the small sliders icon next to the **Search bar** row.

| Setting | What it does |
|---|---|
| **Width** | How wide the glass pill is, from 360px to 900px. |
| **Glass blur** | How frosted the glass looks. 0px is clear, 40px is heavy frost. |
| **Opacity** | How much of the background shows through the fill. |
| **Style** | **Solid**, **Gradient**, **Liquid**, **Frozen**. |
| **Colour** | Opens the colour picker for the bar. Gradient, Liquid and both mixed styles use both stops. |
| **Reset search bar** | Puts the bar back to the default width, blur, opacity, colour and style. |

The search bar is independent of the theme. It draws its own fill, border and text ink, and the ink flips between light and dark from the luminance of the colour you pick, so a pale bar still gets readable text. Light theme restyles the settings panel only.

### Clock

Open it with the small clock icon next to the **Clock** row.

| Setting | What it does |
|---|---|
| **Show clock** | Turns the clock on or off. |
| **Size** | 20px to 110px. |
| **Style** | **Solid** plain text, **Gradient** text, **Liquid** animated gradient text, **Frozen** frosted text with an icy glow. All four are text only — the clock never draws a background panel. |
| **Colour** | Opens the colour picker for the clock. Gradient and Liquid use both stops. |
| **Seconds** | Adds seconds to the time. |
| **24-hour time** | Switches between 24-hour and 12-hour. |
| **Set position** | Enters positioning mode. |
| **Reset clock** | Puts the clock back to the default look and position. |

**Positioning the clock.** Click **Set position**. The panel closes, a **Done** bar appears, and the clock becomes draggable. Drag it anywhere, then click **Done**. The position is saved and clamped so the clock cannot be dragged off-screen; it is clamped again when the window is resized.

### Oneko

Oneko lives on the new tab only. It follows the pointer, treats the search bar as solid, and walks around it instead of through it. When the pointer sits on the bar itself, the cat parks on the bar's edge facing the pointer and picks the chase back up the moment the pointer leaves.

| Control | What it does |
|---|---|
| **Oneko** switch | Turns the cat on or off. |
| **Coat** | Opens the coat picker: 24 coats, from Classic and Calico to Ghost, Vaporwave, Blue Frost and Midnight Blue, plus a custom sprite sheet. Size, opacity and tint live here too. |
| **Pause / Resume** | Pause sends the cat to its nap spot and keeps it there. Resume returns it to following. |
| **Options** | Opens the options below. |

Options:

| Option | What it does |
|---|---|
| **Follow the cursor** | On: walks after the pointer. Off: stays where it is. |
| **Behaviour** | One of **Sleepy**, **Curious** or **Playful**. Only one at a time. |
| **Nap while typing** | Curls up on the nap spot as soon as you type in a field. |
| **Nap spot** | **Search bar top** or **Custom**. |
| **Adjust nap area** | Only enabled for **Custom**. Shows a draggable, resizable box on the page; drag the box to move it, drag a corner to resize it down to 20 × 20. The area is stored as fractions of the window, so it survives a resize. |
| **Pick up and toss** | Drag the cat and throw it. A slow drag just repositions it; a flick throws it along the line you threw. It spins, bounces off the window edges and off the search bar, then settles wherever it runs out of speed. |
| **Petting** | Click the cat and it scratches the air, purrs, and throws a few hearts. Click the kitten for a smaller version of the same. With **Pick up and toss** off, a click still pets. Turn both off and the cat ignores the pointer completely. |
| **Baby** | Adds a kitten that follows the big cat, naps beside it, plays with it, and bolts when you grab or throw the adult. The kitten copies the adult's coat, tint and opacity at about 58% of its size. It cannot be picked up or thrown. |
| **Treats** | Double tap empty space to drop a treat. The cat runs to it, eats it, then goes back to following. While paused it stays asleep and the treat waits for it. A treat also parks the cat: follow pauses for 30 seconds, and a second treat releases it early. A reload clears it. |
| **Thoughts** | Little speech bubbles above the cat. |
| **Speed** | 2 to 24. |
| **Follow distance** | How close the cat tries to stay, 16px to 200px. |
| **Reset Oneko** | Puts the cat back to the default coat and behaviour. |

Behaviour is one setting, not three switches:

| Mode | What it does |
|---|---|
| **Sleepy** | Dozes off on the nap spot after about seven seconds of a still pointer. |
| **Curious** | Once it has stood still for 1.8 to 3.2 seconds, a small chance each tick to wander 90 to 280 pixels to a random point. |
| **Playful** | Same still window, a small chance of a 1.4-second sprint, plus the occasional sprint while it is chasing the pointer. |

**Search bar top** anchors the nap spot to the bar's left corner and scales with the bar: the strip is a quarter of the bar's width, capped at 150px, inset from the bar's end by a third of its height. Widen or narrow the bar and the strip moves with it, so the cat naps in the same-looking spot at 360px or 900px. The cat picks a random point inside it, so it does not always nap in the same pixel.

A custom sprite is a **PNG sheet, 8 frames by 4 rows**, 256×128 pixels. The cat scales it to the size you pick.

### Authenticator

Click the **shield** button in the settings header. The authenticator is a separate view inside the panel.

| Action | What it does |
|---|---|
| **Add** | New account. Name is optional, Account and Key are required. |
| **Import** | Reads a LovelyTabs export, a JSON array of entries, or a text file of `otpauth://` links. |
| **Export** | Downloads every account as a JSON file. |
| **Scan** | Reads a QR code from a screenshot. |
| **Copy** | Click a code to copy it. |
| **Edit** | Click an account to change its name, account, key, type or period. |
| **Delete account** | Removes one account. |

Adding an account:

- **Name** — optional label, shown above the account.
- **Account** — required, the email or username the code belongs to.
- **Key** — required, the Base32 secret, spaces and dashes are ignored.
- **Type** — **Time based (TOTP)** or **Counter based (HOTP)**.
- **Period** — 15, 30 or 60 seconds for TOTP.
- **Counter** — starting counter for HOTP.

Codes are six digits, SHA-1, the standard used by most services. TOTP entries show a progress bar for the current period. Copying an HOTP code increments its counter and saves it.

**Scanning a QR code.** Click **Scan**, pick a screenshot or photo containing the QR code. Chrome's native `BarcodeDetector` is tried first; if it is unavailable, the bundled decoder handles it. Nothing is uploaded — the image is decoded in the page.

#### Security model

The authenticator is local, and the design is deliberately simple:

- Secrets are stored in `chrome.storage.local` inside one **AES-GCM** encrypted record.
- The 256-bit AES key is generated on this device and kept in `localStorage` under `lt_auth_key`.
- An optional password adds a **PBKDF2-SHA256** hash (120,000 iterations) inside the encrypted record. The password gates the UI; it does not replace the device key.
- **Lock now** clears the decrypted accounts from memory and shows the password screen. **Erase authenticator and key** deletes the encrypted record and the device key.
- **Closing the panel does not lock the vault.** Use **Lock now**, or set a password and lock it when you step away.
- There is **no recovery**. If you forget the password, erase the authenticator and re-import your accounts. If you clear the extension's site data, the key is gone and the vault cannot be decrypted.
- **Exported files are plain text.** An export contains every secret in readable JSON. Move it somewhere safe and delete it when you are done.

This is a convenience vault on your own machine, not a hardened password manager. Anyone who can read your Chrome profile can read the key.

### Advance settings

| Control | What it does |
|---|---|
| **Image / Video** | Replace the shipped background media. |
| **Cat sprite** | Replace the cat sheet with your own 8×4 PNG. |
| **Font** | Load a WOFF, WOFF2, TTF or OTF file and apply it to the whole page, including the clock and settings. The preview tile turns accent while a custom font is loaded. |
| **Cursor** | Load a PNG, GIF, WebP, CUR or SVG cursor. The preview tile shows an arrow while the system cursor is in use. |
| **Animate custom cursor** | On: the image follows the pointer as an element, so GIF and animated SVG cursors actually animate. Off: the image is used as a native CSS cursor. |
| **Settings keybind** | Click the box and press a combination. `Esc` cancels. |
| **Show the settings tutorial again** | Reopens the first-run tutorial. |

Resets:

| Reset | What it clears |
|---|---|
| **Look** | Theme, dim, background, custom colour, animation, and the whole search bar (width, blur, opacity, style, colour). |
| **Clock** | Clock settings and position. |
| **Oneko** | Coat, size, opacity, tint, behaviour and nap spot. |
| **Text** | Custom font and cursor. |
| **Reset everything** | Every setting and every custom file. **The authenticator is kept.** |

Reset everything asks for confirmation before it runs.

---

## Privacy

- **No analytics, no accounts, no network calls of its own.** The extension never contacts a server you did not ask it to.
- **Settings stay on your computer.** They live in Chrome's local storage and in the extension's own IndexedDB database.
- **Your custom pictures, videos, fonts, cursors and cat sprites never leave your computer.** They are stored locally, not uploaded.
- **Authenticator secrets stay local.** Codes are generated in the page with the Web Crypto API. No code, secret or account name is sent anywhere.
- **Search suggestions are sent to Google.** When you type in the search bar, the partial text is sent to `suggestqueries.google.com` to fetch the dropdown, the same way Google's own page does. Turn the search bar off and no suggestion requests are made.

### Permissions

| Permission | Why |
|---|---|
| `storage` | Save your settings and the encrypted authenticator record. |
| `unlimitedStorage` | Keep custom background media in IndexedDB. |
| `https://suggestqueries.google.com/*` | Fetch the search suggestion dropdown. |

There is no `tabs`, `history`, `cookies`, `scripting` or `<all_urls>` permission.

---

## Updates

Updates come from GitHub and there is no switch to turn them off.

The manifest carries an `update_url` pointing at this repo's latest release:

```
https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest/download/update.xml
```

Chrome reads that feed on its own schedule, sees a higher `version`, downloads the signed `.crx` from the same release and swaps it in. The feed is written by `scripts/pack.js`, so the version in the feed always matches `manifest.json`.

**Packed install (the one that updates itself).** Install `lovelytabs.crx` once, from the latest release. Chrome derives the extension ID from the signing key, so every later release lands on the same install. Chrome checks for a new build every few hours and updates silently.

**Unpacked install (the dev folder).** Chrome ignores `update_url` for unpacked extensions — that is a Chrome rule, not a LovelyTabs one. Pull the latest instead:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/update.ps1
```

Then press reload on `chrome://extensions`. `-Pack` also rebuilds the CRX.

**Releasing.** Bump `version` in `manifest.json`, tag `v<version>`, push the tag. `.github/workflows/release.yml` checks the tag against the manifest, packs and signs the CRX with the `CRX_PRIVATE_KEY` secret, writes `update.xml` and attaches both to the release.

> The signing key in `updates/key.pem` is local only and git-ignored. Losing it means a new extension ID and a fresh install. The same key has to be in the `CRX_PRIVATE_KEY` repo secret for CI.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| New tab still shows Google | Open `chrome://extensions`, check LovelyTabs is on, then open a brand-new tab. |
| Extension shows an error and won't load | The folder moved or was renamed. Remove it from `chrome://extensions` and load it again from its new location. |
| New tab is blank or unstyled | The folder is gone. Chrome needs the files where you first loaded them. |
| Background video is black | Chrome blocked autoplay. Click anywhere on the page once. |
| No suggestions appear | Check the extension has permission for `suggestqueries.google.com` in `chrome://extensions`, then reload the extension. Suggestions also need an internet connection. |
| Search bar vanished | The **Search bar** switch is off. Open the settings panel and turn it back on. |
| Cat is gone | The **Oneko** switch is off, or the cat is paused mid-walk. Turn it on or press **Resume**. |
| Cat will not nap where I put it | Set **Nap spot** to **Custom**, press **Adjust nap area**, drag the box where you want it, then press **Done**. |
| Clock will not drag | Dragging only works in positioning mode. Click **Set position**, drag, then **Done**. |
| Custom font looks unchanged | The font file may be protected or unsupported. Try a WOFF2 or TTF, then reload the page. |
| Custom cursor does not move smoothly | Turn **Animate custom cursor** off to use the native cursor path, or use a smaller image. |
| Authenticator asks for a password I forgot | There is no recovery. Open **Security**, erase the authenticator, and import your accounts again. |
| Authenticator codes are wrong | Check the device clock. TOTP depends on the system time being correct. |
| After an update, nothing changed | Click the reload arrow on the LovelyTabs card in `chrome://extensions`, then open a new tab. |

---

## Files

| Path | What it is |
|---|---|
| `manifest.json` | Tells Chrome what the extension is and what it may do. |
| `newtab.html` | The page itself. |
| `css/style.css` | All the styling: glass, panel, clock, cat, authenticator. |
| `js/theme-init.js` | Applies your saved theme before the page draws, so there is no white flash. |
| `js/app.js` | Backgrounds, media, colour picker, clock, settings, suggestions, assets, resets. |
| `js/auth.js` | The authenticator: encrypted vault, TOTP/HOTP, import, export, QR scan. |
| `js/oneko.js` | The cat. |
| `js/qr.js` | Vendored jsQR decoder, loaded only if QR scanning needs it. |
| `assets/` | The shipped background video, picture, icons and cat sprite sheets. |
| `updates/` | The signing key pair. The private half is git-ignored. |
| `scripts/pack.js` | Packs and signs the CRX, writes `dist/update.xml`. |
| `scripts/update.ps1` | Pulls the latest release into an unpacked install. |
| `docs/` | Screenshots from v1.4.0, kept for reference. |
| `LICENSE` | MIT, plus third-party notices for jsQR and Lucide. |

The whole thing is plain HTML, CSS and JavaScript. There is no build step and there are no dependencies — what is in the folder is what runs. `scripts/pack.js` uses only Node's standard library plus the Chrome binary already on the machine.

---

## Size and performance

- About **5.3 MB** with the shipped video, about **0.6 MB** without it.
- In still mode the video is never downloaded or decoded.
- The video pauses when the tab is in the background, and resumes when you come back.
- The cat pauses while the tab is hidden.
- Custom media is stored in IndexedDB, so a large clip does not slow the page down.
- Authenticator codes are only generated while its panel is open.

---

## Credits

Background art and video are bundled for the demo. Replace them with anything you like through **Advance settings**.

The QR fallback is [jsQR](https://github.com/cozmo/jsQR) 1.4.0, Apache-2.0. Some inline icon geometry follows [Lucide](https://lucide.dev), ISC.

Built for Chrome, tested on Chrome, on Windows.

---

## License

MIT. See [LICENSE](LICENSE).
