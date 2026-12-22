# ORRERY Web HUD

Cross-platform web dashboard starter, stored separately from the original macOS SwiftUI source.

## Preview locally
Run a static web server from this folder, for example:

```bash
python -m http.server 8080
```

Open http://localhost:8080/web/ (from the repository root).

## Included in this first web milestone
- Responsive Windows / iPhone layout
- Animated reactor visualization
- Browser microphone reactivity (permission required; audio remains in the browser)
- Tokyo weather and 4-day forecast through Open-Meteo
- Honest placeholder states for features requiring a secure connector

## Not yet implemented
Cloud settings sync, Windows telemetry agent, market data, authenticated AI usage integration, and direct desktop Codex control. These require hosted services, credentials, and/or a separately installed local agent. The page does not claim to provide them yet.

This is an independent web implementation inspired by the public README and screenshots of the MIT-licensed ORRERY project; it is not a conversion of the SwiftUI app.
