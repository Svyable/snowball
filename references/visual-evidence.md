# Visual evidence: make the mechanism visible

A research page should make its strongest real result easier to inspect, not
stronger than the evidence. Start with the actual public task and the native
representation. This is a communication companion to the
[Pages acceptance standard](pages-acceptance.md), not a second deployment
policy or a mandatory visual theme.

## One page, one first impression

Give the visitor one legible question or mechanism above the fold: what changed,
what can I investigate, or what can I compute? Use the native visual itself
when it is the product. A useful layout is **subject / contrast / next action**:
a dominant visual, one comparable view or result, then a clear way to explore
the source, evidence, or interactive control. Keep existing functionality.

- **Native screenshots** show what the application actually does. Capture an
  actual route, label its state, and retain source revision and capture receipt.
- **Observations** need source, time, units, and acquisition or processing
  context. A composite is not necessarily a single photograph.
- **Models and forecasts** need assumptions, units, time horizon, and uncertainty
  where available. Distinguish a measured input from the model fitted to it.
- **Illustration** may be useful for an abstract mechanism. Label it as such;
  never represent generated artwork as a real site, instrument reading,
  archaeological survey, or verified scientific result.

Use original/licensed visuals and honor source credit. If a user wants a
specific native view, do not substitute stock or generative images for it.
The attractive default should be the most accurate useful view, not necessarily
the most visually complex.

## Storytelling without distortion

For a share card at 1200×630, reserve a strong readable title, a dominant image,
and at most one short qualifier. Test the composition at 390 pixels wide.
Tiny text is for the actual page, not the thumbnail. Prefer two readable
panels to a grid of tiny panels; each panel should answer a different question.
Use a versioned image and the static crawler contract in the Pages standard.

When contrasting conditions:

- **Then / now:** use the same subject, comparable perspective and actual
  time labels. Mark reconstructions as models. Do not imply that a model is
  present-day footage, an independently dated observation, or an exact survey.
- **Before / after a control:** keep the scale, baseline, and comparison group
  fixed unless the change itself is clearly shown. A difference should not arise
  from crop, palette, or axis range alone. Highlight the control that changes it.
- **Timelines:** show actual distinct states, UTC/time zone when needed, source
  cadence, gaps and forecast/observation boundaries. Never synchronize
  physically different clocks just for symmetry. Preserve shareable state
  without relying exclusively on a URL fragment for social metadata.
- **Quantitative:** show units, numerator/denominator, evidence tier, date and
  uncertainty. If a number is a count of source locations, graph classes,
  proposals or proofs, state which. Keep categorical evidence distinct; absence
  of an observation is not zero. A logarithmic or truncated axis needs labeling.
- **Qualitative:** label meaning and evidence, not decorative certainty.
  A schematic can reveal structure without claiming measured geometry.

A static thumbnail cannot guarantee animation in a social platform. An optional
silent clip should be an actual recorded native sequence or clearly labeled
illustration; keep a useful still, controls, and a route to the real interaction.

## Motion and accessibility

Make the logo or hero alive only when motion clarifies the mechanism or helps
orientation. Prefer small original SVG/CSS motion or native state transitions.
Keep a stable layout and readable title, and avoid unnecessary high-frequency
movement, rapid flashes and decorative overload. Honor
`prefers-reduced-motion`, provide pause/stop for persistent motion, and never
make a result accessible only during an animation. Do not autoplay audio.
Ensure keyboard navigation, clear focus, descriptive alternative text, sufficient
contrast, and mobile controls that remain reachable. Preserve the existing
application's input/output behavior and its no-animation fallback.

Use the existing About/footer treatment for source, Sven Hardy Benson's public
GitHub profile, and LibLib Galaxy on owned public sites, as specified in the
[Pages acceptance standard](pages-acceptance.md). Preserve third-party license
and upstream author credit.

## Three concrete patterns

- [Wonders: Giza](https://svyable.github.io/Wonders/giza/) and the
  [Wonders atlas](https://svyable.github.io/Wonders/) show an actual captured
  native Giza time state beside a source-linked underground schematic, and
  modeled historical/current-period comparisons across three different sites.
  [Source revision](https://github.com/Svyable/Wonders/tree/593f2047f8517aff219965d709fb9382ee5575c9)
  and [native capture gate](https://github.com/Svyable/Wonders/actions/runs/53197849917).
  The underlying native model is not an independent archaeological survey;
  BENEATH display lanes are not scan geometry. The eleven captured native
  timeline positions have date labels; disputed interpretations were off.
  [Live deployment and crawler receipt](https://github.com/Svyable/Wonders/actions/runs/53199801023).
- [Chemical Commons](https://svyable.github.io/chemical-commons/) describes
  bounded chemical graph space. A good visual shows the model boundary and
  what the counted class means rather than a gallery of imagined successful
  compounds. Keep source graph/model counts and experimental evidence separate.
  See the [pinned charter/model README](https://github.com/Svyable/Chemical-Commons/blob/50e52fe6417394749781a1063ed377304845e58c/README.md);
  graph existence, novelty, binding, treatment efficacy and patent rights
  are distinct claims. No experimental or clinical conclusion follows from
  counting graph classes.
- [Magnetosphere's source guide](https://github.com/Svyable/Magnetosphere/blob/8becb23d3d5766ce0b68a7503d0938165c6f7173/README.md)
  distinguishes NOAA L1 measured wind from estimated Earth arrival,
  an empirical magnetopause, NOAA forecast aurora, illustrative field paths,
  and dated NASA/NOAA imagery. A useful view shows the physical clock/source
  of each layer and leaves missing measurements missing. A real dated Earth
  image should never be confused with the 3D globe or model overlay.

These are design examples with stated scope, not claims that every visual,
project forecast, or scientific interpretation has independent validation.

## Preflight and production evidence

Review one representative desktop view and narrow 320/390-pixel views of the
actual route, with ordinary and reduced-motion settings. Test the real user
control (time slider, evidence filter, measurement input, or equivalent).
Check readable contrast/focus and overflow; keep screenshots showing the
actual state. Inspect the actual card at full and thumbnail size, verify
labels and source rights, then use the repository's native tests and exact
Pages/crawler acceptance gate.

A useful receipt extends the existing Pages receipt without duplicating it:

```json
{
  "captureSourceCommit": "<actual pinned source>",
  "route": "<actual public or candidate entry>",
  "state": {"time": "<label>", "controls": "<selected values>"},
  "visualClass": "native screenshot | observation | model | illustration",
  "sourceOrModel": "<actual source and assumptions>",
  "viewportsChecked": [320, 390, 1280],
  "reducedMotionChecked": true,
  "captureDigest": "<actual SHA-256>"
}
```

This is an example schema, not an assertion that any viewport passed.
Record missing checks as pending. Do not publish an unsupported visual,
fake result, or failed route while waiting for a renderer. If an image
cannot be verified, hold the image and preserve the existing public page.
