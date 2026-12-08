# iOS Simulator capture → `site/assets/ios`

The phone on the portfolio is built from the iOS Simulator's own pixels (iPhone 17, iOS 27.2, 402 × 874 pt @3x).
This folder re-creates those assets, e.g. after an iOS update. Captures go to `work/` (git-ignored: they are
Apple screenshots).

```bash
pip install -r tools/ios_capture/requirements.txt   # numpy pillow scipy (+ fonttools brotli for fonts)
```

## 1. Capture (Simulator)

Boot the iPhone 17 simulator once, then:

| file in `work/ref/` | how |
|---|---|
| `clean.png`, `clean_dark.png` | `capture.sh B light clean`, `capture.sh B dark clean_dark` |
| `layoutA.png`, `layoutA_dark.png` | `capture.sh A light layoutA`, `capture.sh A dark layoutA_dark` |
| `page2.png` | after `layoutA`: swipe left once, `xcrun simctl io booted screenshot work/ref/page2.png` |
| `lock2.png`, `lock2_dark.png` | press Lock, then Home (wakes to the lock screen with **no** notifications); take the screenshot while the pulsing "Swipe up to open" hint is off |
| `aod.png` | press Lock only (dimmed always-on frame), screenshot — used for the Dynamic Island measurement |
| `notif_lock.png`, `notif_lock_dark.png` | lock screen with **one** notification: `xcrun simctl push booted com.apple.MobileSMS tools/ios_capture/push.json` |
| `settings_light.png` | launch Settings in light mode, screenshot (white background behind the status bar) |
| `set_general_light.png`, `set_general_dark.png` | Settings → General, in light and dark (back button + page metrics) |
| `set_camera_light.png`, `set_camera_dark.png` | Settings → Camera (switch, section header and footer metrics; reference only) |
| `mac-mail.png` | 1024 px macOS Mail icon (the Simulator has no Mail app) |

`work/dev/` holds the vector chrome: `pdftocairo -svg` of the device type's framebuffer mask
(`/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 17.simdevicetype/Contents/Resources/<uuid>.pdf` → `mask.svg`)
and of `PhoneComposite.pdf`, `Mute BTN.pdf`, `Vol BTN.pdf`, `X_Power BTN.pdf` from
`/Library/Developer/DeviceKit/Chrome/phone11.devicechrome/Contents/Resources/`.

## 2. Build

```bash
python3 tools/ios_capture/build.py            # all;  --only light | dark | icons
```

Writes wallpapers (home + lock, light + dark, @2x/@3x), the glass dock / Search pill / notification platter,
widget plates, Apple icons (with exact anti-aliased alpha), Magnit / Sawab / LinkedIn icons with the real glass rim,
status-bar glyphs and the bezel. `work/geometry.json` has the measured corner sizes.

How it works: UI on top of the wallpaper (status bar, clock, home indicator, notification text) is removed by
inpainting; the lock screen gives the pixels hidden behind the dock and pill on the home screen; icons are cut
with Apple's continuous-corner shape (taken from the framebuffer mask) and un-premultiplied against the clean
wallpaper so they work on any background.

The fonts (`site/assets/fonts/sf-pro.woff2`, `sf-clock.woff2`) come from `/System/Library/Fonts/SFNS.ttf`
via `fontTools.varLib.instancer` + `pyftsubset`; see the comment in `site/fonts.css`.
