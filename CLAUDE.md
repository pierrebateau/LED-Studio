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

## Rules

- Engine only uses everyday controller requests (login, read effects/map, choose effect, mode, brightness,
  live frames). Never write firmware, network settings, names, stored layout or driver settings to controllers.
- Keep server/engine dependency-free (stdlib only); keep the frontend build-free.
- Version bump: `VERSION`/`BETA` in server.py **and** `Version` in windows/setup/Setup.cs; add a CHANGELOG.md entry.
- Code comments and docs use plain, user-facing language (see module docstrings) — follow that style.
