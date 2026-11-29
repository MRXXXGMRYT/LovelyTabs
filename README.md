# MotionTabs

**v1.4.0**

A Chrome new-tab page that replaces the default Google page with a full-screen video or picture background, a frosted-glass search bar with live suggestions, and a settings panel you open by nudging the right edge of the screen.

No build tools. No account. No tracking. You download the folder, point Chrome at it, and it works.

**[Download the latest release →](https://github.com/MRXXXGMRYT/MotionTabs/releases/latest)**

![The MotionTabs new tab page: a full-screen video background with a glass search bar](docs/01-new-tab.jpg)

---

## Read this first

> **Chrome only.**
> This is a Chrome extension. It was built and tested on **Google Chrome on Windows** and nothing else. It may work on other Chromium browsers such as Edge, Brave or Opera, but that has not been tested and is not supported. It will **not** work on Firefox or Safari — those browsers use a different extension system.

> **Chrome reads the folder live, every time you open a tab.**
> Do not keep this folder in `Downloads`. Do not put it on a USB stick or in a folder you plan to clean out. If you move, rename or delete the folder after installing, the extension breaks and your new tab goes blank.
>
> Put it somewhere permanent and boring first, for example:
>
> - `C:\Users\<your-name>\Documents\MotionTabs`
> - `C:\Users\<your-name>\Projects\MotionTabs`
> - `D:\Apps\MotionTabs`
>
> Then install from that location and leave it there.

> **This is an unpacked extension, not a store install.**
> Chrome will show a "Developer mode" warning and may offer to turn the extension off each time it starts. That is normal for extensions that are not in the Chrome Web Store. If Chrome asks, choose **Keep**.

---

## Is it safe?

Fair question for anything you install by hand. The release ZIP was scanned by **VirusTotal**, which runs it past 64 different antivirus engines at once:

![VirusTotal report for MotionTabs-v1.4.0.zip: 0 of 64 security vendors flagged it as malicious](docs/07-virustotal.png)

**0 of 64 engines flagged it as malicious.** You do not have to take a screenshot's word for it — open the report yourself and check the hash:

**[VirusTotal report for `MotionTabs-v1.4.0.zip` →](https://www.virustotal.com/gui/file/13bc1d8db5255eb5155ab75e1b4b1f3e77c884c06a4e2a6f587b4f24af948e1e/detection)**

The file's SHA-256 fingerprint is:

```
13bc1d8db5255eb5155ab75e1b4b1f3e77c884c06a4e2a6f587b4f24af948e1e
```

If the file you downloaded has that same fingerprint, it is byte-for-byte the file that was scanned — not a copy, not something someone edited. Check yours like this:

**Windows (PowerShell):**

```
Get-FileHash .\MotionTabs-v1.4.0.zip -Algorithm SHA256
```

**macOS or Linux:**

```
shasum -a 256 MotionTabs-v1.4.0.zip
```

If the output matches the fingerprint above, the file is clean. If it does not match, do not install it — download the ZIP again from the release page.

> **What the scan cannot tell you.** A clean scan means no known malware signature matched on the day it was checked. It is not a promise about the future, and it says nothing about whether the code does what it claims. For that, the whole extension is plain, readable HTML, CSS and JavaScript in a folder you can open in any text editor — there is nothing compiled, packed or hidden. The Files section below lists every file.

---

## What it does

| | |
|---|---|
| **Background** | A looping video, a still picture, a solid colour or a gradient — your choice. |
| **Search bar** | A glass pill that searches Google, with live suggestions as you type. |
| **Settings** | Slide-out panel: theme, bar width, animation, blur, dim, background, custom media. |
| **Your own media** | Replace the background image and video with your own files. They stay on your computer. |
| **Two themes** | Dark and light, both drawn to match the frosted glass. |

Everything saves automatically. Close the tab, open a new one, your settings are still there.

---

## Install

You do not need to know how to code. You need about two minutes.

### Step 1 — Download and unzip

Open the **[latest release](https://github.com/MRXXXGMRYT/MotionTabs/releases/latest)** and download **`MotionTabs-v1.4.0.zip`** from the **Assets** list at the bottom of the release notes.

1. Find the ZIP in your `Downloads` folder.
2. Right-click it → **Extract All…** → **Extract**.
3. You now have a folder called **`MotionTabs`**.
4. Move that folder somewhere permanent before installing — not `Downloads` (see the warning above).

**Prefer git?** Run `git clone https://github.com/MRXXXGMRYT/MotionTabs.git` and use the folder it creates.

Either way, the folder you install from must have `manifest.json` directly inside it — not another folder deeper.

### Step 2 — Open Chrome's extension page

Type this into Chrome's address bar and press Enter:

```
chrome://extensions
```

### Step 3 — Turn on Developer mode

Flip the **Developer mode** switch in the top-right corner of that page. Three new buttons appear.

### Step 4 — Load the folder

Click **Load unpacked**. A file picker opens. Select the **MotionTabs** folder itself — the one with `manifest.json` inside it — and click **Select Folder**.

MotionTabs appears in the list, switched on.

### Step 5 — Open a new tab

Press `Ctrl + T`. That is it. The new tab is yours.

> If you see the old Google page instead, make sure MotionTabs is switched **on** in `chrome://extensions`, then open a brand-new tab. Tabs that were already open keep the old page.

---

## Using it

### The settings panel — the one hidden control

There is no button, gear or menu anywhere on the page. The only way in is the **right edge of the screen**, and this is what trips people up, so watch it once:

![Animation: the mouse moves to the right edge, a small < handle appears after two seconds, clicking it opens the settings panel, and closing it returns to the new tab](docs/08-handle.gif)

The order matters:

1. **Move the mouse to the very right edge** — the last few pixels of the window, not near the edge.
2. **Hold it still for about two seconds.** Nothing happens for two full seconds. That is deliberate: it stops the panel from popping open every time your cursor drifts right.
3. **A small `<` handle slides out.** Click it.
4. **The panel opens** on the right side and stays open.
5. **Move the mouse away** and the handle hides itself. The panel does not close — it waits until you click the `✕`.

![The settings panel open on the right side of the screen](docs/02-settings.jpg)

Clicking anywhere outside the panel also closes it. To open it again, go back to the right edge and hold for two seconds — same as the first time.

### What each setting does

| Setting | What it does |
|---|---|
| **Theme** | Dark or Light. Changes the glass, the text and the panel. |
| **Search bar Width** | How wide the glass pill is, from 360px to 900px. |
| **Animation** | On: the video background loops. Off: the video is unloaded and a still picture is shown instead, which saves memory. |
| **Glass blur** | How frosted the search bar looks. 0px is clear, 40px is heavy frost. |
| **Dim** | Darkens the background so the search bar stays readable over a bright picture. |
| **Background** | White, Black, or **Custom color** for any colour or gradient. |
| **Advance settings** | Replace the background picture and the background video with your own files. |

### Search suggestions

Start typing in the search bar and a list drops down under it.

![Typing "disc" shows a dropdown of suggestions under the search bar](docs/03-suggestions.jpg)

- `↑` and `↓` move through the list.
- `Enter` searches the highlighted suggestion.
- `Esc` closes the list.
- Clicking a suggestion searches for it straight away.

Press `/` anywhere on the page to jump into the search bar without using the mouse.

### Backgrounds and your own files

![The Background group with the white and black preview cards, plus Advance settings](docs/04-background.jpg)

The two cards are one-click backgrounds. Each one shows a miniature browser window so you can see what you are picking.

**Custom color** opens a colour picker: a solid colour or a two-stop gradient, a hue and brightness square, a hex box if you know the code you want, eight presets, a screen eyedropper on Chrome versions that support it, and an angle dial for gradients.

![The custom colour picker with a gradient option](docs/06-colour-picker.jpg)

**Advance settings** lets you swap the shipped picture and video for your own:

- **Image** — PNG, JPG, WebP or SVG.
- **Video** — MP4, GIF or APNG. GIF and APNG play as images; only MP4 uses the video decoder.

Click **Replace**, pick a file, and it changes immediately. Your file is copied into the extension's own storage, so it keeps working after a restart. Replacing again overwrites the old one; to get the shipped background back, remove the extension's site data in Chrome settings.

### Light theme

![The same new tab in light theme](docs/05-light-theme.jpg)

Both themes are complete — the panel, the picker and the suggestion list all follow the theme you pick.

---

## Privacy

- **No analytics, no accounts, no network calls of its own.** The extension never contacts a server you did not ask it to.
- **Settings stay on your computer.** They live in Chrome's local storage and in the extension's own database.
- **Your custom pictures and videos never leave your computer.** They are stored locally, not uploaded.
- **Search suggestions are sent to Google.** When you type in the search bar, the partial text is sent to `suggestqueries.google.com` to fetch the dropdown, the same way Google's own page does. If you would rather not, do not type in the bar — pressing Enter still searches normally.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| New tab still shows Google | Open `chrome://extensions`, check MotionTabs is on, then open a brand-new tab. |
| Extension shows an error and won't load | The folder moved or was renamed. Remove it from `chrome://extensions` and load it again from its new location. |
| New tab is blank or unstyled | The folder is gone. Chrome needs the files where you first loaded them. |
| Background video is black | Chrome blocked autoplay. Click anywhere on the page once. |
| No suggestions appear | Check the extension has permission for `suggestqueries.google.com` in `chrome://extensions`, then reload the extension. Suggestions also need an internet connection. |
| Custom background disappeared | Chrome's site data was cleared. Load the file again through Advance settings. |
| Settings panel won't open | The handle needs the mouse at the **last few pixels** of the right edge, held still for **two full seconds**. Moving off the edge restarts the count. Then click the `<` that appears. |
| After an update, nothing changed | Click the reload arrow on the MotionTabs card in `chrome://extensions`, then open a new tab. |

---

## Files

| Path | What it is |
|---|---|
| `manifest.json` | Tells Chrome what the extension is and what it may do. |
| `newtab.html` | The page itself. |
| `css/style.css` | All the styling: colours, glass, panel, previews. |
| `js/theme-init.js` | Applies your saved theme before the page draws, so there is no white flash. |
| `js/app.js` | Everything else: backgrounds, media, colour picker, settings, suggestions. |
| `assets/` | The shipped background video, picture and icons. |
| `docs/` | The screenshots and the demo animation in this file. |

The whole thing is plain HTML, CSS and JavaScript. There is no build step and there are no dependencies — what is in the folder is what runs.

---

## Size and performance

- About **5.1 MB** with the shipped video, about **0.4 MB** without it.
- In still mode the video is never downloaded or decoded.
- The video pauses when the tab is in the background, and resumes when you come back.
- Custom media is stored in IndexedDB, so a large clip does not slow the page down.

---

## Credits

Background art and video are bundled for the demo. Replace them with anything you like through **Advance settings**.

Built for Chrome, tested on Chrome, on Windows.
