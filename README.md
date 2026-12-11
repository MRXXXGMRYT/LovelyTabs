# LovelyTabs

**v1.6.0**

A Chrome and Firefox new-tab page that replaces the default new tab with a full-screen video or picture background, a frosted-glass search bar with live suggestions, a clock, a small cat that walks around the page, and an authenticator for your two-factor codes. The toolbar button opens a compact Everywhere panel — over the page in Chrome, in a LovelyTabs tab in Firefox — and your font, cursor and cat can optionally follow you across the web.

No build tools. No account. No tracking. You download the folder, point your browser at it, and it works.

**[Download the latest release →](https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest)**

---

## Read this first

> **Chrome, and Firefox 140+.**
> Built and tested on **Google Chrome 159 on Windows** and **Mozilla Firefox 161 on Windows**. Chrome is the primary target. Edge, Brave and Opera may work, but they have not been tested and are not supported. Firefox 140 or newer is supported. Safari is not supported.

> **Firefox installs are temporary until the add-on is signed.**
> Firefox stable only permanently installs signed add-ons. The Firefox ZIP in each release is for **`about:debugging` → Load Temporary Add-on**, which lasts until Firefox closes. AMO signing is not set up yet. See the Firefox install steps below.

> **Unpacked installs read the folder live, every time you open a tab.**
> Do not keep this folder in `Downloads`. Do not put it on a USB stick or in a folder you plan to clean out. If you move, rename or delete the folder after installing, the extension breaks and your new tab goes blank. In Firefox the temporary add-on also loads from this folder until Firefox restarts.
>
> Put it somewhere permanent and boring first, for example:
>
> - `C:\Users\<your-name>\Documents\LovelyTabs`
> - `C:\Users\<your-name>\Projects\LovelyTabs`
> - `D:\Apps\LovelyTabs`
>
> Then install from that location and leave it there.

> **The Chrome ZIP is an unpacked extension, not a store install.**
> Chrome will show a "Developer mode" warning and may offer to turn the extension off each time it starts. That is normal for extensions that are not in the Chrome Web Store. If Chrome asks, choose **Keep**.

---

## What's new in 1.6.0

- **Firefox support** — LovelyTabs now runs in Firefox 140+ from the same source as the Chrome build. The new tab, search suggestions, clock, Oneko, authenticator, custom fonts and cursors, toolbar Everywhere settings (opened in a LovelyTabs tab), site rules and optional all-sites access all work. The release build rewrites Chrome's `background.service_worker` into Firefox's `background.scripts`; Chrome rejects a manifest that declares both.
- **Smaller fish treats** — the treat is now about 45% of the cat's height instead of a fixed 32px, and it resizes live when the Oneko size slider moves. At the default 32px cat that is about 14px; at the 72px maximum it is about 32px.
- **Separate Firefox download** — each release now includes `LovelyTabs-firefox-v1.6.0.zip` without the Chrome CRX, ready for `about:debugging` → Load Temporary Add-on.
- **Browser-neutral permission text** — the Everywhere permission prompts now say "browser" instead of "Chrome", so they read correctly in both browsers.

## What's new in 1.5.3

- **Fish treats** — the cat's treat is now the fish from the sprite art, in two colour variants. Each drop picks a variant and an angle at random, so it looks different every time.
- **Everywhere stylesheet refresh** — updating LovelyTabs now refreshes the injected Everywhere stylesheet and repairs open tabs instead of serving a cached copy, so new cursor and cat styles appear after an update.

## What's new in 1.5.2

- **Everywhere in the toolbar** — click the LovelyTabs toolbar icon and a compact Everywhere panel slides over the page you are on. It shows only the global switches, site rules and the authenticator. If Chrome will not let a page be modified (`chrome://` pages, the Chrome Web Store, the PDF viewer), the same panel opens on a LovelyTabs tab instead.
- **Everywhere effects** — independent **Custom font**, **Custom cursor** and **Oneko** switches for other websites, all off by default. They reuse the font file, cursor file, cat coat and cat options from the new tab; the new-tab settings stay independent.
- **Optional all-sites access** — installing still asks for no broad warning. Chrome asks for access the first time you turn on an Everywhere switch. If you say no, nothing runs, and a **Grant access to all sites** button appears so you can allow it later; an Allow rule also waits for that grant.
- **Site rules** — add, change or remove rules for individual sites. **Allow** turns all three effects on for that site even when the master switches are off; **Block** turns all three off even when they are on. Up to 500 sites, stored by origin.
- **Oneko away from home** — on sites with no LovelyTabs search bar there is no bar to nap on, so the cat curls up where it is. Cursor and cat effects run in the top frame only.
- **Two clear homes** — the new tab keeps its own settings and no Everywhere section. The toolbar panel keeps the Everywhere controls and the authenticator, with no new-tab settings in the way.
- **Skipped pages** — `chrome://` pages, the Chrome Web Store and the PDF viewer are never touched. Font effects also need a normal `http` or `https` page.

## What's new in 1.5.1

- **CRX in the release ZIP** — the download now contains the signed `lovelytabs.crx` next to the unpacked folder, plus a CRX install guide below. The private `.pem` key is not included and is not needed.
- **Tutorial edge zone** — the real right-edge hover zone is shown while the tutorial is open, and **Got it** removes it. The miniature red zone inside the tutorial card is smaller and matches the browser scale.
- **Safer resets** — every reset, including **Reset everything**, asks **Are you sure?** in a custom dialog with an irreversible-action warning; **Reset everything** also notes that the authenticator and its key are kept, and a separate **Cursor** reset was added.
- **Behaviour ladder** — Sleepy dozes on the nap spot, Curious explores more and occasionally dozes on the spot before exploring again, and Playful never sleeps, roams further, and plays with the kitten by chasing or circling it.
- **New defaults** — the clock and Oneko start switched off. The clock's default position is the bottom-left.
- **Authenticator back button** — the `<` header button returns from the account form or password/security panel to the main authenticator list.
- **Search and clock styles** — Solid uses one colour; Gradient uses both colours with an adjustable angle; Liquid flows both colours; Frozen uses both with an icy shimmer and no hard right-to-left cut.
- **Fixes** — the pause button now swaps to a resume icon, and the previous follow-area, kitten, throw-momentum, pixel-treat, and Lucide-icon polish remain included.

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

## Is it safe?

Fair question for anything you install by hand. The signed **LovelyTabs 1.5.1** build was scanned by **VirusTotal**, which runs it past 59 different antivirus engines at once:

![VirusTotal report for the 1.5.1 lovelytabs.crx: 0 of 59 security vendors flagged it as malicious](docs/07-virustotal.png)

**0 of 59 engines flagged it as malicious.** You do not have to take a screenshot's word for it — open the report yourself:

**[VirusTotal report for `lovelytabs.crx` →](https://www.virustotal.com/gui/file/4d9dda6ae14a3756147aa126ed6747c2e759512d1edae8ebb2961000ce3d0ecc)**

The report identifies the file as **LovelyTabs 1.5.1**. Chrome stamps each CRX with a fresh timestamp when it packs it, so every build has its own SHA-256; the report covers the 1.5.1 code, not one exact download checksum. **1.5.3 and 1.6.0 have not been separately scanned.** Their changes are the fish treat art, the smaller treat sizing, the Everywhere stylesheet refresh fix and the Firefox compatibility work, on top of 1.5.2's toolbar panel, optional Everywhere content scripts and site rules; all of it is plain, readable JavaScript and image files in the files listed below.

> **What the scan cannot tell you.** A clean scan means no known malware signature matched on the day it was checked. It is not a promise about the future, and it says nothing about whether the code does what it claims. For that, the whole extension is plain, readable HTML, CSS and JavaScript in a folder you can open in any text editor — there is nothing compiled, packed or hidden. The Files section below lists every file.

---

## What it does

| | |
|---|---|
| **Background** | A looping video, a still picture, a solid colour or a gradient — your choice. |
| **Search bar** | A glass pill that searches Google, with live suggestions as you type. Width, blur, opacity, colour and four styles. Can be switched off. |
| **Clock** | A large clock you can style, colour and place anywhere on the page. |
| **Oneko** | A sprite cat that lives on the new tab, follows your pointer, walks around the search bar, naps on top of it and can be tossed. It can also visit other sites, if you let it. |
| **Authenticator** | Your TOTP and HOTP codes, generated locally, behind a shield icon in the settings panel. |
| **Everywhere panel** | The toolbar button opens the global options over any website: font, cursor, Oneko, site rules and the authenticator. |
| **Everywhere** | Optional custom font, custom cursor and Oneko on other websites, with per-site Allow and Block rules. |
| **Settings** | Slide-out panel: theme, bar width, animation, blur, dim, background, clock, cat, custom media, fonts, cursors, keybind. |
| **Your own media** | Replace the background image and video with your own files. They stay on your computer. |
| **Two themes** | Dark and light, both drawn to match the frosted glass. |

Everything saves automatically. Close the tab, open a new one, your settings are still there.

---

## Install

You do not need to know how to code. You need about two minutes.

### Step 1 — Download and unzip

Open the **[latest release](https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest)** and download the ZIP for your browser from the **Assets** list at the bottom of the release notes:

| Browser | File |
|---|---|
| Chrome | **`LovelyTabs-v1.6.0.zip`** |
| Firefox | **`LovelyTabs-firefox-v1.6.0.zip`** |

1. Find the ZIP in your `Downloads` folder.
2. Right-click it → **Extract All…** → **Extract**.
3. You now have a folder called **`LovelyTabs`**.
4. Move that folder somewhere permanent before installing — not `Downloads` (see the warning above).

**Prefer git?** Run `git clone https://github.com/MRXXXGMRYT/LovelyTabs.git` and use the folder it creates for Chrome. The checkout carries Chrome's manifest; for Firefox, copy the folder and run `node scripts/firefox-manifest.js <copy>` once to rewrite the background key. The release ZIP already does this for you.

Either way, the folder you install from must have `manifest.json` directly inside it — not another folder deeper.

### Chrome — load the folder

#### Step 2 — Open Chrome's extension page

Type this into Chrome's address bar and press Enter:

```
chrome://extensions
```

#### Step 3 — Turn on Developer mode

Flip the **Developer mode** switch in the top-right corner of that page. Three new buttons appear.

#### Step 4 — Load the folder

Click **Load unpacked**. A file picker opens. Select the **LovelyTabs** folder itself — the one with `manifest.json` inside it — and click **Select Folder**.

LovelyTabs appears in the list, switched on.

#### Step 5 — Open a new tab

Press `Ctrl + T`. That is it. The new tab is yours.

> If you see the old default page instead, make sure LovelyTabs is switched **on** in `chrome://extensions`, then open a brand-new tab. Tabs that were already open keep the old page.

#### Option B — Install the CRX (auto-updating)

The Chrome release ZIP also contains **`lovelytabs.crx`** inside the extracted `LovelyTabs` folder. This is the packed, signed build. It installs like an extension instead of a live folder, so Chrome can update it from future releases on its own.

1. Unzip the release as in **Step 1**. You should see `lovelytabs.crx` next to `manifest.json`.
2. Open `chrome://extensions` and turn on **Developer mode**, as in **Steps 2–3**.
3. Drag **`lovelytabs.crx`** from the folder onto the `chrome://extensions` page.
4. If Chrome asks, choose **Add extension**.

> **CRX or unpacked?** Use the CRX if you want Chrome to update LovelyTabs automatically. Use **Load unpacked** if you want to edit the files or pull updates yourself. Installing both creates two copies of the extension — remove one first.

### Firefox — temporary install

Firefox stable only permanently installs signed add-ons. The Firefox ZIP is **not signed**, so it is loaded as a temporary add-on. It works normally and overrides the new tab, but Firefox forgets it when the browser closes. AMO signing is not set up yet.

1. Download **`LovelyTabs-firefox-v1.6.0.zip`** and extract it. You should see `manifest.json` inside the `LovelyTabs` folder.
2. Open this page in Firefox:

   ```
   about:debugging#/runtime/this-firefox
   ```

3. Click **Load Temporary Add-on…**.
4. Select **`manifest.json`** inside the extracted `LovelyTabs` folder.
5. Open a new tab. LovelyTabs is now your new tab page.

> **After a Firefox restart**, open `about:debugging` and load the same `manifest.json` again. A permanent, self-updating Firefox build needs the add-on to be signed on addons.mozilla.org or self-hosted with a signed XPI.

> **Firefox toolbar.** The LovelyTabs button may appear in the toolbar overflow menu (`»`). Right-click it and choose **Pin to Toolbar** if you want it beside the address bar.

> **Do not install the Firefox ZIP through `about:addons`.** Firefox will reject it as unsigned. Use `about:debugging` instead.

---

## First run

The first time the page opens, a short tutorial points at the right edge of the screen, paints the real hover zone in red, and shows the settings keybind. Press **Got it** and the red zone disappears.

Three ways in, any one works:

- **The toolbar button.** Click the LovelyTabs icon in the browser toolbar. In Chrome the Everywhere panel opens over whatever page you are on; in Firefox it opens on a LovelyTabs tab. On Chrome pages the browser will not modify, it opens on a LovelyTabs tab instead.
- **The right edge.** Move the pointer into the last **46 pixels** of the window, at the right edge, and hover there for **two seconds**. A small `<` handle slides out. Click it.
- **The keybind.** `Ctrl + Shift + L` opens and closes the panel immediately. You can record a different combination in **Advance settings → Settings keybind**.

Clicking anywhere outside the panel closes it. Inside a sub-panel, one outside click steps back to the main panel, and the next closes it. The panel header holds a **shield** button that opens the authenticator.

> The toolbar panel holds only the Everywhere options and the authenticator. The new tab keeps its full settings panel and does not show the Everywhere section. Firefox opens the Everywhere panel in a LovelyTabs tab instead of drawing over the page.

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
| **Colour** | Opens the colour picker for the bar. Solid uses the first colour; Gradient, Liquid and Frozen use both. |
| **Reset search bar** | Puts the bar back to the default width, blur, opacity, colour and style. |

**Solid** uses the first colour as a flat fill. **Gradient** blends both colours at the angle you choose. **Liquid** animates a slow two-colour flow across the bar. **Frozen** uses both colours for an icy fill, takes its outline from the second colour, and runs a smooth shimmer with no hard right-to-left cut.

The search bar is independent of the theme. It draws its own fill, border and text ink, and the ink flips between light and dark from the luminance of the colour you pick, so a pale bar still gets readable text. Light theme restyles the settings panel only.

### Clock

Open it with the small clock icon next to the **Clock** row. The clock starts **off** by default and, when first enabled, sits in the **bottom-left** corner.

| Setting | What it does |
|---|---|
| **Show clock** | Turns the clock on or off. |
| **Size** | 20px to 110px. |
| **Style** | **Solid** plain text, **Gradient** text, **Liquid** animated text, **Frozen** frosted text with an icy glow. All four are text only — the clock never draws a background panel. |
| **Colour** | Opens the colour picker for the clock. Solid uses the first colour; Gradient, Liquid and Frozen use both. |
| **Seconds** | Adds seconds to the time. |
| **24-hour time** | Switches between 24-hour and 12-hour. |
| **Set position** | Enters positioning mode. |
| **Reset clock** | Puts the clock back to the default look and position. |

**Positioning the clock.** Click **Set position**. The panel closes, a **Done** bar appears, and the clock becomes draggable. Drag it anywhere, then click **Done**. The position is saved and clamped so the clock cannot be dragged off-screen; it is clamped again when the window is resized.

### Oneko

Oneko lives on the new tab and is **off by default**. Once switched on, it follows the pointer, treats the search bar as solid, and walks around it instead of through it. When the pointer sits on the bar itself, the cat parks on the bar's edge facing the pointer and picks the chase back up the moment the pointer leaves. An optional **Everywhere → Oneko** switch puts the same cat on other websites; see [Everywhere](#everywhere).

| Control | What it does |
|---|---|
| **Oneko** switch | Turns the cat on or off. |
| **Coat** | Opens the coat picker: 24 coats, from Classic and Calico to Ghost, Vaporwave, Blue Frost and Midnight Blue, plus a custom sprite sheet. Size, opacity and tint live here too. |
| **Pause / Resume** | Pause sends the cat to its nap spot and keeps it there; the button changes to a resume icon. Resume returns it to following. |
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
| **Baby** | Adds a kitten that spawns on the nap spot with the big cat, follows it, naps beside it and plays with it. In **Playful** mode the two chase each other and run in circles. The kitten stays with the adult even when the adult is grabbed, thrown or petted, copies the adult's coat, tint and opacity at about 58% of its size, and cannot be picked up or thrown. |
| **Treats** | Double tap empty space to drop a treat. The cat runs to it, eats it, then goes back to following. While paused it stays asleep and the treat waits for it. A treat also parks the cat: follow pauses for 30 seconds, and a second treat releases it early. A reload clears it. |
| **Thoughts** | Little speech bubbles above the cat. |
| **Speed** | 2 to 24. |
| **Follow area** | Radius of the circle around the cat that starts the chase. The pointer inside the circle starts it following; leaving stops it. 50px up to the whole screen; the cat stops 16px short. A ring previews the area while you drag the slider. |
| **Reset Oneko** | Puts the cat back to the default coat and behaviour. |

Behaviour is one setting, not three switches:

The modes form a ladder: lazy, balanced, playful.

| Mode | What it does |
|---|---|
| **Sleepy** | Dozes off on the nap spot after about seven seconds of a still pointer. Lazy and unchanged. |
| **Curious** | Explores more, wandering 110 to 300 pixels to random points. Every few explorations it sleeps on the spot for 3.6 to 7.8 seconds, then wakes and explores again. |
| **Playful** | Never sleeps. Roams further and more often than Curious, adds short sprints, and plays with the kitten by chasing it or running circles around it. |

**Search bar top** anchors the nap spot to the bar's left corner and scales with the bar: the strip is a quarter of the bar's width, capped at 150px, inset from the bar's end by a third of its height. Widen or narrow the bar and the strip moves with it, so the cat naps in the same-looking spot at 360px or 900px. The cat picks a random point inside it, so it does not always nap in the same pixel.

A custom sprite is a **PNG sheet, 8 frames by 4 rows**, 256×128 pixels. The cat scales it to the size you pick.

### Everywhere

Click the LovelyTabs toolbar icon to open the **Everywhere** panel. It has three independent switches, all off by default. They decide what happens on ordinary websites, beyond the new tab.

| Switch | What it does |
|---|---|
| **Custom font** | Applies the font file loaded in Advance settings to every page you visit. |
| **Custom cursor** | Uses the cursor file loaded in Advance settings on every page you visit. |
| **Oneko** | Puts the cat on every page you visit, with the coat, size, opacity, tint and options from the new tab. |

The first time you turn one on, the browser asks for permission to read and change data on all websites. The extension installs without that permission and without the warning. If you decline, nothing runs; open the panel and click **Grant access to all sites** when you change your mind. An Allow rule also needs this access before it can do anything.

- **Top frame only.** Font, cursor and cat are applied to the page itself, not to embedded frames.
- **No search bar, no problem.** On a site with no LovelyTabs search bar the cat curls up where it is instead of walking to a nap strip that does not exist.
- **Skipped pages.** Browser-internal pages (`chrome://…` in Chrome, `about:…` in Firefox), the Chrome Web Store, `addons.mozilla.org` and the PDF viewer cannot be modified. In Chrome the toolbar button opens the Everywhere panel on a LovelyTabs tab there instead; Firefox always opens the panel in a tab.
- **Independent.** Turning on Everywhere does not change the new tab's own switches, and turning the new tab's cat off does not stop the Everywhere cat. The font and cursor switches use whichever files you loaded for the new tab.

#### Site rules

Open **Everywhere → Sites → Manage**. Rules are stored by site origin (`https://example.com`), not by full page address.

- **Allow** turns all three effects on for that site, even if the master switches are off.
- **Block** turns all three off for that site, even if the master switches are on.
- A site with no rule follows the three master switches.
- Use **This site** at the top of the list to allow or block the site you were on when you opened the panel.
- **Clear all site rules** removes every rule but leaves the master switches alone.

Up to 500 rules are kept. Font, cursor and cat all follow the same rule for a site; there are no per-effect site rules.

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
| **Back `<`** | Returns from the account form or the password/security panel to the main authenticator list. |

Adding an account:

- **Name** — optional label, shown above the account.
- **Account** — required, the email or username the code belongs to.
- **Key** — required, the Base32 secret, spaces and dashes are ignored.
- **Type** — **Time based (TOTP)** or **Counter based (HOTP)**.
- **Period** — 15, 30 or 60 seconds for TOTP.
- **Counter** — starting counter for HOTP.

Codes are six digits, SHA-1, the standard used by most services. TOTP entries show a progress bar for the current period. Copying an HOTP code increments its counter and saves it.

**Scanning a QR code.** Click **Scan**, pick a screenshot or photo containing the QR code. Chrome's native `BarcodeDetector` is tried first; Firefox does not expose it, so the bundled decoder handles it there. Nothing is uploaded — the image is decoded in the page.

#### Security model

The authenticator is local, and the design is deliberately simple:

- Secrets are stored in the extension's local storage (`chrome.storage.local` in Chrome, `browser.storage.local` in Firefox) inside one **AES-GCM** encrypted record.
- The 256-bit AES key is generated on this device and kept in `localStorage` under `lt_auth_key`.
- An optional password adds a **PBKDF2-SHA256** hash (120,000 iterations) inside the encrypted record. The password gates the UI; it does not replace the device key.
- **Lock now** clears the decrypted accounts from memory and shows the password screen. **Erase authenticator and key** deletes the encrypted record and the device key.
- **Closing the panel does not lock the vault.** Use **Lock now**, or set a password and lock it when you step away.
- There is **no recovery**. If you forget the password, erase the authenticator and re-import your accounts. If you clear the extension's site data, the key is gone and the vault cannot be decrypted.
- **Exported files are plain text.** An export contains every secret in readable JSON. Move it somewhere safe and delete it when you are done.

This is a convenience vault on your own machine, not a hardened password manager. Anyone who can read your browser profile can read the key.

### Advance settings

| Control | What it does |
|---|---|
| **Image / Video** | Replace the shipped background media. |
| **Cat sprite** | Replace the cat sheet with your own 8×4 PNG. |
| **Font** | Load a WOFF, WOFF2, TTF or OTF file and apply it to the whole page, including the clock and settings. The preview tile turns accent while a custom font is loaded. Turn on **Everywhere → Custom font** to use the same file on other websites. |
| **Cursor** | Load a PNG, GIF, WebP, CUR or SVG cursor. The preview tile shows an arrow while the system cursor is in use. Turn on **Everywhere → Custom cursor** to use the same file on other websites. |
| **Animate custom cursor** | On: the image follows the pointer as an element, so GIF and animated SVG cursors actually animate. Off: the image is used as a native CSS cursor. Applies to Everywhere too. |
| **Settings keybind** | Click the box and press a combination. `Esc` cancels. |
| **Show the settings tutorial again** | Reopens the first-run tutorial, including the real red edge zone. |

Resets:

| Reset | What it clears |
|---|---|
| **Look** | Theme, dim, background, custom colour, animation, and the whole search bar (width, blur, opacity, style, colour). |
| **Clock** | Clock settings and position. |
| **Oneko** | Coat, size, opacity, tint, behaviour, nap spot, follow area and baby. |
| **Text** | Custom font. |
| **Cursor** | Custom cursor file and animation setting. |
| **Site rules** | Every Allow and Block rule. The Everywhere switches stay as they are. |
| **Reset everything** | Every setting and every custom file. **The authenticator is kept.** |

Every reset opens a custom **Are you sure?** dialog with an irreversible-action warning. **Reset everything** also confirms that the authenticator and its key are kept.

---

## Privacy

- **No analytics, no accounts, no network calls of its own.** The extension never contacts a server you did not ask it to.
- **Settings stay on your computer.** They live in the browser's extension storage and in the extension's own IndexedDB database.
- **Your custom pictures, videos, fonts, cursors and cat sprites never leave your computer.** They are stored locally, not uploaded. When an Everywhere font or cursor is active, its bytes are handed to the page's own CSS from local storage; nothing is sent to a server.
- **Everywhere effects are opt-in and visible.** They only run after you switch one on, grant the optional all-sites access, and are not blocked by a site rule. Browser-internal pages, the Web Store, `addons.mozilla.org` and the PDF viewer are skipped.
- **Authenticator secrets stay local.** Codes are generated in the page with the Web Crypto API. No code, secret or account name is sent anywhere.
- **Search suggestions are sent to Google.** When you type in the search bar, the partial text is sent to `suggestqueries.google.com` to fetch the dropdown, the same way Google's own page does. Turn the search bar off and no suggestion requests are made.

### Permissions

| Permission | Why |
|---|---|
| `storage` | Save your settings, site rules and the encrypted authenticator record. |
| `unlimitedStorage` | Keep custom background media in IndexedDB. |
| `https://suggestqueries.google.com/*` | Fetch the search suggestion dropdown. |
| `scripting` | Open the Everywhere panel on the current page, apply Everywhere effects and inject the custom font CSS. |
| `activeTab` | Lets the toolbar button work on the tab you are looking at, only after you click it. |
| `<all_urls>` (optional) | Needed only for Everywhere effects and Allow rules. The browser asks when you first enable one; decline and nothing runs. |

There is no `tabs`, `history` or `cookies` permission, and no always-on all-sites access. The extension installs without the all-sites warning; the optional permission is requested at runtime and can be revoked in `chrome://extensions` (Chrome) or `about:addons` (Firefox) at any time.

---

## Updates

**Chrome** updates come from GitHub and there is no switch to turn them off. **Firefox** has no update path yet: the ZIP is unsigned, loaded through `about:debugging`, and must be loaded again after Firefox closes.

The manifest carries an `update_url` pointing at this repo's latest release:

```
https://github.com/MRXXXGMRYT/LovelyTabs/releases/latest/download/update.xml
```

Chrome reads that feed on its own schedule, sees a higher `version`, downloads the signed `.crx` from the same release and swaps it in. The feed is written by `scripts/pack.js`, so the version in the feed always matches `manifest.json`.

**Packed install (the one that updates itself).** Install `lovelytabs.crx` once, from the latest release ZIP. Chrome derives the extension ID from the signing key, so every later release lands on the same install. Chrome checks for a new build every few hours and updates silently. The CRX is signed; the private `.pem` key is not distributed and is never needed to install or use LovelyTabs.

**Unpacked install (the dev folder).** Chrome ignores `update_url` for unpacked extensions — that is a Chrome rule, not a LovelyTabs one. Pull the latest instead:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/update.ps1
```

Then press reload on `chrome://extensions`. `-Pack` also rebuilds the CRX.

**Firefox.** The Firefox ZIP is a temporary add-on. There is no auto-update and no `update_url`. To move to a newer version, extract the new ZIP, open `about:debugging#/runtime/this-firefox`, and load its `manifest.json` again. A permanent, self-updating Firefox build needs the add-on signed on addons.mozilla.org or a signed self-hosted XPI; neither is set up yet.

**Releasing.** Bump `version` in `manifest.json`, tag `v<version>`, push the tag. `.github/workflows/release.yml` checks the tag against the manifest, packs and signs the CRX with the `CRX_PRIVATE_KEY` secret, writes `update.xml`, builds the Chrome ZIP and the Firefox ZIP, rewrites the Firefox manifest to use `background.scripts`, and attaches all four assets to the release.

> The signing key in `updates/key.pem` is local only and git-ignored. Losing it means a new extension ID and a fresh install. The same key has to be in the `CRX_PRIVATE_KEY` repo secret for CI.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Toolbar icon opens a LovelyTabs tab instead of a panel | In Firefox this is normal: the Everywhere panel opens in a tab. In Chrome, the page cannot be modified — browser-internal pages, the Chrome Web Store, `addons.mozilla.org` or the PDF viewer. This is the intended fallback. |
| Toolbar icon does nothing | Reload LovelyTabs in `chrome://extensions` (Chrome) or `about:debugging` (Firefox), then try a normal `http` or `https` page. |
| Everywhere switches will not turn on | Add a font or cursor file first, then click **Grant access to all sites** if the browser asks. You can also check the extension's site access in `chrome://extensions` (Chrome) or `about:addons` (Firefox). |
| Everywhere effects are missing on one site | Open **Everywhere → Sites** and check for a **Block** rule. Browser-internal pages, the Chrome Web Store, `addons.mozilla.org` and the PDF viewer are always skipped. |
| Everywhere cat or cursor is missing inside a frame | Those effects run in the top frame only, by design. |
| An Allow rule is not doing anything | Allow and Block need the optional all-sites access. Grant it in the Everywhere panel. |
| New tab still shows the default page | Open `chrome://extensions` (Chrome) or `about:debugging` (Firefox), check LovelyTabs is on, then open a brand-new tab. |
| Extension shows an error and won't load | The folder moved or was renamed. Remove it in the browser's extension page and load it again from its new location. |
| New tab is blank or unstyled | The folder is gone. The browser needs the files where you first loaded them. |
| Background video is black | The browser blocked autoplay. Click anywhere on the page once. |
| No suggestions appear | Check the extension has permission for `suggestqueries.google.com` in the browser's extension page, then reload the extension. Suggestions also need an internet connection. |
| Search bar vanished | The **Search bar** switch is off. Open the settings panel and turn it back on. |
| Cat is gone | The **Oneko** switch is off, or the cat is paused mid-walk. Turn it on or press **Resume**. |
| Cat will not nap where I put it | Set **Nap spot** to **Custom**, press **Adjust nap area**, drag the box where you want it, then press **Done**. |
| Clock will not drag | Dragging only works in positioning mode. Click **Set position**, drag, then **Done**. |
| Custom font looks unchanged | The font file may be protected or unsupported. Try a WOFF2 or TTF, then reload the page. |
| Custom cursor does not move smoothly | Turn **Animate custom cursor** off to use the native cursor path, or use a smaller image. |
| Authenticator asks for a password I forgot | There is no recovery. Open **Security**, erase the authenticator, and import your accounts again. |
| Authenticator codes are wrong | Check the device clock. TOTP depends on the system time being correct. |
| After an update, nothing changed | Click the reload arrow on the LovelyTabs card in `chrome://extensions`, or load the add-on again in `about:debugging` on Firefox, then open a new tab. |
| Firefox forgets LovelyTabs after a restart | Expected for an unsigned add-on. Open `about:debugging#/runtime/this-firefox` and load `manifest.json` again. |
| Firefox rejects the ZIP in `about:addons` | The ZIP is unsigned. Use `about:debugging` → **Load Temporary Add-on…** instead. |
| Firefox toolbar icon is missing | It may be in the overflow menu (`»`). Right-click it and choose **Pin to Toolbar**. |

---

## Files

| Path | What it is |
|---|---|
| `manifest.json` | Tells Chrome and Firefox what the extension is and what it may do. |
| `newtab.html` | The page itself, reused as the toolbar Everywhere panel. |
| `css/style.css` | All the styling: glass, panel, clock, cat, authenticator, site rules. |
| `css/global.css` | Scoped styling for the optional Everywhere cursor and cat. |
| `js/theme-init.js` | Applies your saved theme before the page draws, so there is no white flash. |
| `js/app.js` | Backgrounds, media, colour picker, clock, settings, suggestions, assets, resets, Everywhere controls and site rules. |
| `js/background.js` | The background script: service worker in Chrome, background page script in Firefox. Handles the toolbar button, optional permissions, Everywhere scripts and font CSS. |
| `js/panel-inject.js` | Builds the Chrome toolbar Everywhere panel on the current page. Firefox opens the panel in a tab instead. |
| `js/global.js` | Content script that applies the optional cursor and cat on other websites. |
| `js/auth.js` | The authenticator: encrypted vault, TOTP/HOTP, import, export, QR scan. |
| `js/oneko.js` | The cat, on the new tab and optionally on other websites. |
| `js/qr.js` | Vendored jsQR decoder, loaded only if QR scanning needs it. |
| `assets/` | The shipped background video, picture, icons, cat sprite sheets and fish treat images. |
| `updates/` | The signing key pair. The private half is git-ignored. |
| `scripts/pack.js` | Packs and signs the Chrome CRX, writes `dist/update.xml`. |
| `scripts/firefox-manifest.js` | Rewrites the copy in the Firefox ZIP to use `background.scripts` and drops Chrome's `update_url`. |
| `scripts/update.ps1` | Pulls the latest release into an unpacked install. |
| `.github/workflows/release.yml` | Builds the Chrome ZIP and Firefox ZIP, publishes the release assets. |
| `docs/` | Screenshots from v1.4.0, kept for reference. |
| `LICENSE` | MIT, plus third-party notices for jsQR and Lucide. |

The whole thing is plain HTML, CSS and JavaScript. There is no build step and there are no dependencies — what is in the folder is what runs. `scripts/pack.js` uses only Node's standard library plus the Chrome binary already on the machine. The Firefox ZIP is the same folder without the CRX, zipped by the release workflow.

---

## Size and performance

- About **5.3 MB** with the shipped video, about **0.6 MB** without it.
- In still mode the video is never downloaded or decoded.
- The video pauses when the tab is in the background, and resumes when you come back.
- The cat pauses while the tab is hidden.
- Custom media is stored in IndexedDB, so a large clip does not slow the page down.
- Authenticator codes are only generated while its panel is open.
- Everywhere scripts are registered only while a cursor, cat or Allow rule needs them, and font CSS is applied only to eligible tabs. All effects are top-frame only.

---

## Credits

Background art and video are bundled for the demo. Replace them with anything you like through **Advance settings**.

The QR fallback is [jsQR](https://github.com/cozmo/jsQR) 1.4.0, Apache-2.0. Some inline icon geometry follows [Lucide](https://lucide.dev), ISC.

Built for Chrome and Firefox, tested on Chrome 159 and Firefox 161 on Windows.

---

## License

MIT. See [LICENSE](LICENSE).
