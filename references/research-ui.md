# Research UI: original, portable static component sandbox

This accompanies [Visual evidence](visual-evidence.md) and [Pages acceptance](pages-acceptance.md). It is a worked communication tool, not a replacement design system, dependency manager, or scientific verification standard. The example in [docs/research-ui](../docs/research-ui/) is intentionally synthetic; the intended Pages route after verified publication is [the component lab](https://svyable.github.io/snowball/research-ui/). The example it explains two competing cut deficits and a capacity saturation threshold. It does not claim a verified physical grid or a new Lean result.

## Eight design references, zero imported code

Read the public introductory pages and licensing terms only. The following are design directions, not endorsements or licenses for any third-party assets.

| Reference | Useful direction for a research instrument | Rights decision |
| --- | --- | --- |
| [affectUI](https://www.affectui.com/) | Stable action states, evidence receipts, transparent status and meaningful empty states | [Installation](https://www.affectui.com/docs/installation) describes React 19; [free examples](https://www.affectui.com/guides/ai-chat-ui-components-react) identify some MIT items. Exact component license still required; no source or Pro assets taken. |
| [Devault](https://devault.design/) | Method-first layout review, clear design tokens, different states rather than a single screenshot | [Terms](https://devault.design/terms) distinguish reference access from redistributing material; [copyright](https://devault.design/copyright) distinguishes third-party screenshots and licensed member assets. No scraping, reference capture, downloaded assets or code. |
| [HorizonX](https://horizonx.so/) | One coherent visual focus with restrained movement | [Terms](https://horizonx.so/terms) restrict redistribution and automated access; commercial product license is not open-source redistribution permission. No textures, shaders, 3D assets or source taken. |
| [EvilCharts](https://evilcharts.com/) | Chart as an instrument: fixed axes, meaningful state and readable details | [Pinned MIT LICENSE](https://github.com/legions-developer/evilcharts/blob/4c2dd7c9bae780703244265c9a4b509d40c055ad/LICENSE), blob `49228a9586c40ffca3c8762ab569138b7d9637dd`. Original SVG instead of React/Recharts/ECharts. |
| [beUI](https://beui.dev/) | Native-feeling controls with purposeful interaction and touch targets | [Pinned public MIT LICENSE](https://github.com/starc007/ui-components/blob/75999bbd147c53f70fda508a5c66d60d97ecb0d2/LICENSE), blob `3db05f80fda0f78fea87bdf4bf94297e915095c8`; [Pro terms](https://beui.dev/terms) prohibit public source redistribution. No source or Pro assets taken. |
| [React Bits](https://reactbits.dev/) | Motion can emphasize a landmark without hiding the content | [Pinned MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/4c1952cc331503abf366deb89df63eaca81f74d3/LICENSE.md), blob `4069ce9d0ef1a712c93d6ce48ade5d5667e0f5ee`, restricts component redistribution and ports. No code, port or logo tool asset taken. |
| [Magic UI](https://magicui.design/) | Generous whitespace, short transitions and purposeful hero hierarchy | [Pinned MIT LICENSE](https://github.com/magicuidesign/magicui/blob/d9bc8c7603c04a8e7a19fdb2573cd33185eec7e8/LICENSE.md), blob `30efc351ba9c469535dc012930ba6ee30c23f957`. No code taken, Pro templates separate. |
| [Aceternity UI](https://ui.aceternity.com/) | A focused hero, comprehensible card groups, optional interaction | [Free-use guide](https://ui.aceternity.com/guides/free-vs-all-access) and [licence](https://ui.aceternity.com/licence) restrict source redistribution. No component, shader or asset taken. |

Our sample is independently written HTML, CSS, SVG and JS under Snowball's 0BSD license. None of those libraries' packages, screenshots, proprietary code, marks, paid assets or fonts is bundled. A future actual code import must identify the exact upstream path, revision, license and notice, and comply with redistribution terms of that file. Do not interpret a gallery's public visibility or a copy button as open-source rights. Never install an unknown component registry or execute its setup code solely because a design looks appealing.

## Portable contract

- **Instrument before effects.** Put a single measurable question, units and a source/evidence qualifier above the fold. Show fixed axes, explicit numerical outputs and a table or equivalent textual representation. Missing data is not zero; an unknown state does not earn a green badge.
- **Motion reveals state, not activity.** Use a short transition tied to an actual user input. A finite original brand pulse is optional. No long-running particle system, unnecessary shaders, scroll hijacking or autoplay audio. OS reduced-motion overrides animation, and a local control is available. Keep the useful initial state in HTML without JavaScript.
- **Mobile evidence drawer.** Use native details/summary, which does not steal focus or require bespoke modal trapping. Keep the evidence reachable at 320 and 390 pixels, input targets at least 44px where practicable, and visual hierarchy unchanged. Use native range/input/button elements and visible focus. If a modal is truly necessary, use a native dialog with close, focus restoration, and keyboard verification.
- **Share the actual state.** Allowlist query parameters, validate bounds, and restore the exact selected value on reload. Never encode private data or tokens in a URL. Clipboard failure leaves a selectable link. Static crawler-readable metadata remains about the page rather than fabricating a state-specific social card. This sandbox reuses Snowball's existing site social image, not a screenshot of a live instrument.
- **Budget.** Example critical HTML+CSS+JS under 20 KiB uncompressed (excludes the existing social image which is not fetched by the document), four local static files, zero runtime dependencies, webfont requests, network telemetry, perpetual animations or backends. For actual map/WebGL/data-heavy research views, set an explicit separate budget and test a representative phone; do not apply this tiny-instrument target to scientific data itself.
- **Preserve native identity.** Adopt a single component at a time, scope CSS variables to the intended component in existing sites, preserve source links, native data view, share metadata, exact evidence and site branding. Do not change ranks or proof status as a design decision.

## Reproduce

```sh
node --test tools/research-ui.test.mjs
node --check docs/research-ui/app.mjs
python3 -m http.server 4173 --directory docs
# On another shell with approved Playwright and Chromium already available:
node tools/research-ui-browser.mjs
```

The Node tests inspect 9,261 finite capacity cases, invalid queries, initial accessible evidence, metadata and the payload budget. The separate browser check is designed for 320/390/1280 widths, exact slider/deep-link state, keyboard disclosure, reduced motion and no-JavaScript initial state. Browser checks and native Pages deployment are separate gates; no assertion of either follows from Node tests.

Start with EnergyLib/AgriLib reserve or resource-allocation instruments, then apply the same evidence drawer to WaveLib and FormalChem measurement constraints, and finally to LibLib's source receipts. Only after a site-specific mobile/desktop check should a component move into the main research route. Keep the existing Pages workflow and per-site source/deployment receipts unchanged.
