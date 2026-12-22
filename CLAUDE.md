# LED Studio

Self-hosted server to design light effects (Studio, desktop browser) and play them from a phone (Remote).
Controls Twinkly Gen 1/Gen 2/Pro, Philips Hue (entertainment area, DTLS) and Govee LAN lights.
Python 3 standard library only — no pip packages. Frontend is plain ES modules, no build step.

## Layout

    led-studio/
      server.py        HTTP server, scene list, PIN, routing; VERSION / BETA constants (~line 883)
      engine.py        one copy loaded per scene: playback, streaming, library, timers, device I/O
      hue.py, dtls_psk.py   Hue Bridge + DTLS-PSK
      govee.py         Govee LAN control
      wiring.py, catalog.py, logbook.py, secure.py (self-signed https on 8443)
      index.html       Remote (mobile view);  lock.html  PIN page
      studio/          Studio UI: index.html, app.css, js/*.js (app, wizard, builder, mapper, setup, drawing, ...)
      studio/my-effects/*.js   effects saved by the Effect Wizard (`var composition = {...}` + Compose.*)
      tools/           regression tests (test_*.py, test-*.mjs) and tools/mapper/ simulations
    docker/, Dockerfile, Containerfile, compose.yaml   container images (ghcr.io/kloozek09/led-studio)
    windows/           Windows setup program (windows/setup/Setup.cs carries the version number too)
    INSTALL-*.md, README.md, CHANGELOG.md

Per-installation data (config.json, layout.json, library/, previews/, scenes/, *-settings.json, logs/,
secure/ ...) lives inside `led-studio/` but is gitignored. Never commit it.

## Run from source

    python3 led-studio/server.py --port 18080 --secure-port 18443
    # Studio: http://localhost:18080/studio/   Remote: http://localhost:18080/

Options also via env vars `LED_STUDIO_<NAME>` (config, data, layout, port, secure-port, hosts).
Only one installation may control a given light at a time — use a separate port/data folder for experiments.

## Tests (same as CI, .github/workflows/tests.yml)

Run from `led-studio/`:

    python -m unittest discover -s tools -p 'test_*.py'
    python tools/mapper/targets.py
    node tools/mapper/recording.mjs
    for s in tools/test-*.mjs; do node "$s" || exit 1; done

Tests use simulated devices and a virtual clock — no network or real controllers. Node 22, Python 3.12.
Single test: `python -m unittest tools/test_playback.py` or `node tools/test-editor.mjs`.

## Color calibration (Twinkly)

Studio frames are r, g, b, w per light, as the eye should see them; w is the 3000 K warm white (#ffb16e) the
Effect Wizard takes the white LED to be. The way to the lights:

    Studio frame (rgbw) -> split_frames (engine.py, once per design) -> device_mixer(c) per Twinkly controller
        -> white_mixer   RGBW with its White LED on: each color's shared white goes to the white LED, as calibrated
        -> balance_mixer White LED off, or RGB lights: red, green and blue each dimmed by the color balance
        -> None          neither in use: the plain conversion (GAMMA, w as warm white on RGB lights)

- Saved per controller in config.json: `white` (RGBW only: on, kelvin 2000-6500 in steps of 100, gain 0.3-2,
  amount 0-1) and `balance` ({red, green, blue}, 0.3-1; not written while it is all 1). `tidy_white`/`tidy_balance`
  read them back; `white_of`/`balance_of` give the values in use. Hue and Govee are not calibrated here.
- `white_mark()` is part of `map_mark()`: a calibration change makes every design of that scene be drawn again.
  Each scene has its own engine copy, so every change goes through that scene's own `white_settings`.
- API (server.py, next to `api/frame-rate`, X-Scene picks the scene):
  `api/white` GET the calibrations; POST `{target, on?, kelvin?, gain?, amount?, red?, green?, blue?}` saves one
  device; with `copyTo: [{scene, target}]` it also copies it (`copy_calibration` in server.py: all checked first
  under SETUP_LOCK; balance to every device, kelvin/gain/amount only to RGBW ones, `on` stays each device's own).
  `api/white-test` POST `{action: show|keep|stop, owner, target, mode: white|color, ...}` shows a test on the
  lights without saving (the locator).
- `studio/js/rgbw.js` mirrors white_mixer in JavaScript (`toLamp`/`fromLamp`, the Effect Wizard's RGBW codes) and
  `kelvin_rgb` mirrors `Compose.kelvin`. Change both sides together; `tools/test-rgbw.mjs` holds bytes made by
  engine.py.
- Previews show w as the 3000 K white (`whiteShown`/`previewWhite`): that is what a mixing RGBW device makes of it.
  Only with a device's White LED off does w go to the white LED alone; then the preview uses its calibrated kelvin
  and gain. One white per scene (its first RGBW device).
- UI: `studio/js/white.js` (the calibration dialog, also Copy to other devices), Devices page in app.js
  (`whiteControls`, `whiteSaved`), the phone's device gear in index.html (`whiteLed`).

## Hue scenes and Hue effects

- 146 effects made from the Philips Hue scene gallery palettes (category "Hue scenes") and ten Hue light effects
  (Candle ... Enchant, category "Hue effects") are ordinary Effect Wizard files in `studio/my-effects/`. A name
  that already existed got " Hue" added (Opal Hue, Nebula Hue ...).
- `studio/categories-default.json`: `categories` and `effects` are what a new install starts with. Effects listed in
  `later` (and categories in `later_categories`) are put into their suggested category once on an existing install
  (`categories()` in server.py keeps track in `seeded`/`seeded_categories`), so one taken out later stays out. A new
  preset that should land in a category on existing installs must be added to `later`.
- They are made by `tools/hue_effects.py` from `studio/hue-palettes.json` (Hue scene palettes from hass-scene_presets,
  Apache-2.0): `--check` (default) compares with the committed files, `--write` writes them and the categories. Only
  files that still have their `// After the Hue ...` line are written; one changed by hand is left alone
  (`--check` lists it). The Effect Wizard's Hue palette picker (`studio/js/hue-palettes.js`) reads the same JSON.

## Effects that come with LED Studio

- `studio/effects-shipped.json` holds a fingerprint of every version of every effect in `studio/my-effects` that has
  ever been shipped. At start-up `update_shipped_effects` (engine.py) replaces an effect that is still exactly one of
  those versions with the one in `studio/bundled-effects` (packed by windows/build.ps1, the container and the Linux/Mac
  update steps); an effect its owner changed, or deleted, is left alone.
- After changing or adding an effect run `python tools/effects_shipped.py --write` (the list only grows);
  `tools/test_shipped_effects.py` fails until it is done. After `tools/hue_effects.py --write`, run it too.

## Rules

- Engine only uses everyday controller requests (login, read effects/map, choose effect, mode, brightness,
  live frames). Never write firmware, network settings, names, stored layout or driver settings to controllers.
- Keep server/engine dependency-free (stdlib only); keep the frontend build-free.
- Version bump: `VERSION`/`BETA` in server.py **and** `Version` in windows/setup/Setup.cs; add a CHANGELOG.md entry.
- Code comments and docs use plain, user-facing language (see module docstrings) — follow that style.
