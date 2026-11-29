# MotionTabs

**v1.1.0**

Lightweight Chrome new-tab replacement: fullscreen video or still background, glass search bar, solid or gradient colours, dark / light themes, and your own background media.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. **Load unpacked** → select this `startpage` folder.
4. Open a new tab.

## Use

- **Search** — type and press Enter. `/` focuses the bar from anywhere.
- **Settings** — move the mouse to the right edge and hold for 2 seconds. A small `<` handle appears. Click it. Moving away hides the handle instantly; the panel stays open until closed.
- **Theme** — dark or light. Applies to the glass, text and panel.
- **Background** — White and Black cards for one-click flat fills, or **Custom color** to open the picker: solid or gradient, hue and saturation square, hex input, presets, screen eyedropper (where Chrome supports it), gradient angle and two stops. Picking a colour drops the video element and frees its buffer; **Use video / image** brings the media layer back.
- **Motion** — on: `assets/bg.mp4` loops. Off: the video element is dropped, its buffer freed, and `assets/bg.webp` is shown instead. Toggling Motion always returns to the media background.
- **Glass blur / Dim / Width** — tune the search-bar frosted blur, the background scrim, and the bar width.
- **Advance settings** — the last row of the panel. Click the label to open it.
  - **Image** — replace the still background. PNG, JPG, WebP, SVG.
  - **Video** — replace the motion background. MP4, GIF, APNG. GIF and APNG loop in an image layer; only MP4 uses the video decoder.
  - The replacement takes effect immediately, overwrites the previous custom file, and survives restarts. No backup is kept — to go back to the shipped background, delete the extension's site data or reload it unpacked.

Settings save to `chrome.storage.local` and mirror to `localStorage` so the theme applies before first paint. Custom media files are stored as Blobs in IndexedDB (`motiontabs-media`); only their names and types ride along in settings, so a 5 MB clip never becomes a 7 MB base64 string. `unlimitedStorage` keeps the quota out of the way.

## Files

| Path | Role |
|---|---|
| `manifest.json` | MV3, `chrome_url_overrides.newtab` |
| `newtab.html` | Markup |
| `css/style.css` | Theme tokens, glass, panel |
| `js/theme-init.js` | Pre-paint theme (blocking, ~0.7 KB) |
| `js/app.js` | Media swap, custom media store, colours, settings, edge handle |
| `assets/bg.mp4` | 1920×1080 H.264, 15 s, ~4.7 MB |
| `assets/bg.webp` | 2560×1440 WebP, ~167 KB |

Source originals (4K PNG, 22 MB MP4) are in `../startpage-source/` and are not part of the extension.

## Weight

- Extension folder: ~5.1 MB (video) / ~0.4 MB without it.
- Still mode never downloads or decodes the video.
- Video pauses when the tab is hidden.
