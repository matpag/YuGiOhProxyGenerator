# YuGiOh Proxy Maker

Create printable Yu-Gi-Oh! proxy cards in English, Italian, German or French from a decklist. Preview cards, edit their text or artwork, and download a PDF for printing.

[Open YuGiOh Proxy Maker](https://matpag.github.io/YuGiOhProxyGenerator/)

## Features

- Import `.ydk` or `.txt` decklists, or enter cards manually.
- Choose English, Italian, German or French card text.
- Switch the interface between Italian, English, German, Spanish and French using the flags. A valid `ui_lang` URL parameter takes priority, followed by the shared `retroformats-ui-language` preference, the legacy `proxy-ui-language` preference, then your browser language (EN fallback). Manual choices update the URL and suite links while preserving other parameters and fragments. The interface also works when browser storage is denied.
- Review a compact card grid or a paginated print-sheet preview, with card zoom.
- Edit card text and artwork with a live preview and fields tailored to the card type.
- Choose Slifer, Obelisk or Ra frame colors for regular Normal and Effect monsters in the editor.
- Use the responsive interface on mobile, including portrait and landscape editors.
- Export printable PDFs with adjustable paper size, margins and card scale.

## How to use

1. Enter one card per line using its exact **English name** or numeric card ID. Add a quantity before the name:

   ```text
   3 Dark Magician
   2 Cyber Dragon
   46986414
   ```

2. Choose the language for the printed cards. The default is English on every page load, independently of your browser or interface language. For example, `Dark Magician` prints as `Mago Nero` in Italian. Use English names in the decklist even when printing in Italian.
3. Generate the preview, review the cards or print sheets, then download the PDF. Interface language and card language are independent.
4. Print at **100% scale**, without fitting to the page. At card scale 100%, cards measure **59 × 86 mm**. The PDF requests actual-size printing (`/PrintScaling /None`). Some viewers or drivers can override this preference, so check the print dialog before printing.

Advanced print settings use percentages for card scale and millimeters for margins and spacing. Changing the list or printed language marks the preview as outdated until you regenerate it. Importing a file replaces the current list.

For Normal and Effect monsters without Pendulum, **Edit card → Frame** offers Standard, Slifer, Obelisk and Ra. The three special palettes use measured original GBI photo references. Use the text and statistic fields to customize the card content; the frame selection is independent of YGOProDeck card data.

To select another illustration, append its index, such as `Dark Magician [1]`. Use the edit button below a preview to customize a copy. Project save/load controls are currently hidden. Generating the decklist again replaces your edits with the card data.

## Run locally

Requires Python 3 and a modern browser. Download or clone this repository, then run:

```sh
python scripts/serve.py
```

Open [http://127.0.0.1:8765/](http://127.0.0.1:8765/). Keep the terminal open while using the app.

## Availability and limitations

English, Italian, German and French TCG card text is supported when the translation is available from YGOProDeck. Spanish is available for the interface only. Some localized sections, including Pendulum effects, are incomplete in the API; these are reported rather than silently printed in English. Card data and artwork require an internet connection on first use. On GitHub Pages, artwork is downloaded through [wsrv.nl](https://wsrv.nl/) to avoid browser CORS restrictions, then cached for offline reuse. The first download requires both YGOProDeck and the image service to be available. The local server downloads artwork directly from YGOProDeck.

This is a prototype: visual fidelity is still being refined, and not every card combination has been validated. Missing translations and unsupported combinations are reported. OCG languages are not currently supported.

Card data is provided by [YGOProDeck](https://ygoprodeck.com/).

## Architecture

The front end uses native HTML/CSS and JavaScript ES modules. Shared application state and derived command rules live in app/js/state/app.js; app/js/application.js owns generation, editing, import and PDF effects. main.js only bootstraps dependencies and updates the UI modules. Editor drafts and preview navigation stay local to their modules. No additional framework or runtime dependency is required.

Each asynchronous operation captures its inputs and checks its operation ID before committing. UI translations read their language from shared state; changing UI language preserves cards, focus, editor drafts and the selected print sheet. Application errors use stable codes and parameters, with a fallback for browser/vendor errors.

All active card frames live together in `app/assets/templates/frames/`: standard PNGs, Pendulum variants and Egyptian God PNG/SVG sources. Their palette and generation manifest are `egyptian-gods-palette.json` and `egyptian-gods-manifest.json`. Nexus decorations stay under `app/assets/templates/nexus/`; its manifest records the imported assets and their original URLs.

## Development checks

Run node --test tests/*.test.js for model, localization, print geometry, state transitions and asynchronous-operation regressions. Run python -m unittest discover -s tests -p "test_*.py" for the local artwork relay.

Browser checks use Playwright and Microsoft Edge against the local server. Run node scripts/check-ui-usability.cjs, node scripts/check-ui-languages.cjs and node scripts/check-app-state.cjs. Set PLAYWRIGHT_MODULE to the installed Playwright module path if necessary. These cover stale previews, file import, print geometry, zoom, editing, PDFs, all five UI languages on narrow/landscape screens, delayed/cancelled operations, editor upload races and slow/failed startup.

For visual refactoring checks, run node scripts/check-ui-visuals.cjs before on the unchanged app, then node scripts/check-ui-visuals.cjs after on the updated app. The script saves 60 desktop/mobile screenshots and compares geometry, control state, messages and card PNG hashes. With Pillow installed, python scripts/compare-ui-visuals.py also compares screenshot pixels. Validation artifacts are local under docs/validation/state-refactor/. Save historical baselines separately before another run. VISUAL_DISABLE_GPU=1 selects software rasterization to reduce screenshot sampling noise.

The full local rendering/research suite is available through node scripts/run-browser-checks.cjs; its historical frame checks also require the local research files under docs/research/.

The interface uses the shared Retroformats foundation in `app/assets/retroformats/`, copied byte-for-byte from the portal's canonical `design-system/`. App-specific styling stays in `app/html/maker.css`; card fonts, templates, rendering and PDF geometry are independent. During an intentional interface redesign, `VISUAL_ALLOW_UI_CHANGES=1` lets `check-ui-visuals.cjs` compare controls, messages, UI/print languages and exact card PNG hashes against the earlier baseline while recording new geometry for visual review. The default comparison remains strict. Screenshot pixel comparison and baseline replacement require reviewing the intended UI changes; never accept changed card output as a styling change.

The tab icon uses the shared Retroformats mark. The Duel Hunters development credit, logo and Instagram link are maintained in the footer of retroformats.com.

### Retroformats handoff (2026-10-17)

Continue work in this repository on `main`. The visual alignment is committed here and published on GitHub Pages; the portal's `.local/worktrees/` directories were temporary implementation copies. The canonical kit and cross-app verification report live in the sibling `YuGiOh Retroformatsdotcom/design-system/` and `YuGiOh Retroformatsdotcom/docs/visual-alignment-verification.md`.

Probability Calculator is the interface style reference. This app stays dark-only; adding a light theme was deferred. Preserve the five UI languages, four print languages and independent English print default. Completed verification included 43 Node tests, 6 Python tests, the suite's 13 browser tests / 101 consistency checks and a before/after PDF comparison with identical content, page geometry and embedded image pixels. Keep renderer and print changes separate from interface styling.

The Egyptian God frames have native SVG sources and baked PNG assets under app/assets/templates/frames/. egyptian-gods-palette.json records photo URLs, hashes, sampled card corners, measured colors, masks and saturation adjustments. With Playwright available, node scripts/build-egyptian-frames.cjs rebuilds the assets from the unchanged Nexus Normal texture. The inherited gold outer hairline is replaced with adjacent body texture so each palette meets the dark border directly. Run node scripts/check-egyptian-frames.cjs for exact alpha/neutral-pixel checks, outer-edge continuity, measured color checks, deterministic repaint, EN/IT rendering, mobile editing in five UI languages and PDF export.

Recorded card responses, artwork and rendering references for automated checks live under tests/fixtures/ and are not included in the published app.
