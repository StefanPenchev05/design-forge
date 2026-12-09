# Art direction, content and assets

Purpose determines the information and interaction. Direction determines how they feel and read. Sample the existing brand first. For new work, name one visual intention and two observable choices that support it. These are starting points.

| Direction and fit | Observable choices | Reconsider when |
| --- | --- | --- |
| Restrained product workspace | Loaded sans with clear labels and tabular digits, neutral working surfaces, one action accent. Compact aligned rows, small radii, elevation on overlays. Use icons or evidence-bearing thumbnails and short state transitions. | A personal narrative needs voice or an object must be seen to be understood. See the [SaaS scales](minimal-saas.md). |
| Editorial reading | Distinct serif or expressive headline against sober captions, a narrow body measure, open paper-like surface, ink-colored links. Flat edges and generous section breaks. Let one annotated photograph occupy more width than the prose. Keep reading still. | Frequent cross-record comparison or a short form is the main task. |
| Expressive brand introduction | A large display face or deliberate scale shift, a saturated area supporting one clear proposition, paced sections around real product imagery. Choose crisp or soft geometry from the brand; add a short reveal only if it clarifies use. | Large theatrics delay an urgent action or the supplied assets cannot sustain the composition. |
| Warm consumer experience | Human-scale headings, open labels, warm neutral surfaces, confident accent on choices. Rounded controls, modest elevation, comfortable touch spacing, close crops that reveal material or use. Use gentle selection feedback. | The density makes comparison difficult or the palette weakens text contrast. |

## Working from a visual reference

Inspect the supplied image at its native proportions. Trace the first three stops for the eye, container and gutter widths, alignment lines, column ratio, text measure, type weight/leading, negative space, surface transitions, crop and focal subject. State which observable properties carry over and what changes for the actual copy, assets, primitives or responsive width. For example, preserve a large figure aligned to the headline, allow a translated title to take another line, and stack the margin caption below the image on a phone. For fidelity work compare rendered and reference views at comparable sizes; distinguish intentional adaptations from defects.

## Set a typographic system

Start with a specimen of actual content in the product's languages. Put a long title, a paragraph, a control label, metadata and the hardest numeric pair together. Choose a face for the voice and for the shapes users must distinguish. A distinctive display face might carry a single release title while familiar text shapes carry the sign-in form. A field manual may get all its hierarchy from one family and a few weights. Pair families when the second face supplies a distinct role. Inspect the transition at the same perceived size and check glyph coverage.

Set body size, leading and measure together, then work up to headings and down to still-legible metadata. Use a larger step for a narrative opening and closer steps where many records must be scanned. Test letter spacing in context, especially small caps, long labels and scripts with connected letters. Align like units and decimals for comparison and try tabular digits when values update. At narrow widths reduce display scale or change the wrap before sacrificing body legibility. Check the actual font files, weights and fallback render with the longest content. A named family in CSS alone supplies no evidence that the font loaded.

## Build a semantic palette

Start with the product's brand material and the tasks that need emphasis. Establish canvas, working and raised surfaces, primary and supporting text, dividers, action and focus roles. Give hover, pressed, selected and disabled states a visible relationship to the resting control. Assign status roles separately from brand and data roles. Use labels, shape or position to carry meaning alongside hue.

For a print archive, a monochromatic ink scale can give photographs priority. An expressive consumer brand might use a warm field and a complementary cool action color. A busy control room may need restrained surfaces and several distinct status signals. Check adjacent colors at their actual area and lightness. A large saturated support region can overwhelm a smaller primary action. Give ordered quantities a lightness progression, diverging values a meaningful midpoint and unrelated series distinguishable categorical roles.

Map roles to the project's token encoding in each supported theme, including portaled content. Check focus across neighboring surfaces, selected text, subdued labels and text over the least favorable part of an image. Use the [contrast procedure](visual-review.md) to record measured results.

## Content and assets

Use concise labels that answer the user's immediate question. Write examples from the same coherent records as the summary. Use verifiable evidence for claims, integrations, endorsements and counts. A functioning sample or an explanation of how something works can supply the evidence for a new product.

Choose the medium by what the audience must see. A photograph can establish material or scale, a diagram can explain a hidden relationship, and sequential illustrations can explain a transformation. An icon can mark a recurring action once its meaning is clear. Use texture where it expresses the material and keeps text legible. If an unusual treatment such as an annotated contact sheet would clarify a comparison, test it with the available subjects and captions.

Set a consistent crop, light or illustration convention for related assets. Name the focal point and what may leave the frame. Place the caption and its subject together in reading order. If a phone crop loses the evidence, change the aspect ratio, supply an authorized alternate crop or show the full image. Confirm the intended usage rights and credit for the chosen asset, including originals or adaptations.

Inspect supplied and existing assets first. When a missing visual matters, obtain a permitted verified asset or generate a suitable original and check the actual file. Record source, credit and intended use. Otherwise choose a typography- or content-led arrangement. Reserve image dimensions or an aspect ratio, set the crop around the focal point and check it on a phone. For documentary detail, fit the full frame or provide access to it. Give informative images alt text describing what matters; mark decorative imagery with empty alt. Preserve the caption and useful text when an image fails. Load the selected font weights and verify the actual face and fallback metrics in the browser.

A chart must answer a named comparison or trend question. Derive marks from the same records as totals. Label units, dates and series, expose underlying values or a table, and preserve meaning without hue or hover. A short set of numbers can be more legible as a list.

The [local river image](../assets/starter/src/examples/media/mississippi.webp) is a resized WebP of the Landsat 7 photograph credited to USGS/NASA. The article reserves its intrinsic aspect ratio so the detached bends stay visible, and retains the source link on image failure. [NASA image and credit](https://science.nasa.gov/resource/meandering-mississippi/)

## Test an expressive idea against its subject

Consider a spread with an editorial reading order, an interactive demonstration of the product, a custom illustration, an annotated data story, a deliberately asymmetric layout, or a quiet background derived from the subject. Describe what the reader learns or recognizes from it. Data-driven decoration should stay distinguishable from measured evidence. Keep one clear path to the content and action, including on touch and without movement. Compare a static composition and the live version for legibility, focus, interruption and runtime cost. If a registry effect fits, inspect that one item and its rights through the [profile index](libraries/README.md).
