# Motion · identify what must stay continuous

Use CSS for a single hover/focus color or an uncomplicated transition. Consider Motion when concurrent reordering, shared geometry, interruption, presence or direct manipulation is material to the task. Inspect local transition components, current framework entry, reduced-motion policy and the rendering boundary first. Motion **15.0.2** ships MIT, depends on `framer-motion 15.0.2`, and declares optional peers React and React DOM each `^18.0.0 || ^19.0.0` and Remix `^3.1.0`. Its resolved framer-motion package declares the same optional peer set. For React, install compatible React/DOM and verify `motion/react`. For imperative DOM animation check exports from `motion`; Vue and Remix integrations have their own setup. [Manifest](https://registry.npmjs.org/motion/15.0.2) · [React](https://motion.dev/docs/react) · [DOM animation](https://motion.dev/docs/animate)

```tsx
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";

function Sample({ id, still }: { id: string; still: boolean }) {
  const present = useIsPresent();
  return <motion.li layout={!still} aria-hidden={!present || undefined}
    exit={{ opacity: 0 }} transition={{ duration: still ? 0 : 0.18, ease: "easeOut" }}>
    {id}
  </motion.li>;
}
export function SampleQueue({ ids }: { ids: string[] }) {
  const still = Boolean(useReducedMotion());
  return <ul><AnimatePresence initial={false}>
    {ids.map(id => <Sample key={id} id={id} still={still} />)}
  </AnimatePresence></ul>;
}
```

The caller owns order and removal. Stable keys carry each sample through layout changes. The example's exiting item is passive, while controls and keyboard focus stay with the caller. A focusable exiting panel needs additional focus/inert handling as soon as it closes. [Layout](https://motion.dev/docs/react-layout-animations) · [Presence](https://motion.dev/docs/react-animate-presence)

| Intent | Implementation choice and check |
| --- | --- |
| Feedback or attention | Show the result, error or active object immediately. A short color/opacity change can reinforce it. Check the same path with no motion. |
| Layout continuity or navigation | Use stable keys and `layout`; where the same object changes containers, verify a shared `layoutId` and scope IDs between independent instances. Route/navigation state, focus and Back belong to the application. |
| Entry/exit | Place keyed children directly under a surviving AnimatePresence. Choose overlap or sequencing according to the task. A fading element can still intercept input. Make the inactive layer unavailable immediately and handle interrupted removal/re-entry. |
| Gesture | Use the installed drag/gesture API with bounds and product-sized targets. Define the committed value, cancellation and keyboard/button alternative. Preserve touch scrolling outside the gesture axis. |
| Scroll, brand or decoration | Use scroll-linked progress only when it explains position, content or a chosen expression. Keep a normal reading order, pointer-independent content and a still composition. Avoid blocking scroll or delaying navigation for a reveal. |

Use the design contract's timing, easing and motion roles, adapting movement distance to screen size. Prefer transforms and opacity when they express the change. Layout reads, large surfaces, filters, SVG stroke changes and simultaneous animations still incur costs. Check a trace during resize, repeated activation or navigation. Cancel imperative controls and dispose observers/listeners on unmount. Avoid a client/server initial state mismatch and keep content visible during hydration. `MotionConfig reducedMotion="user"` can handle layout/transform preferences; opacity and continuous decorative loops may still need an explicit `useReducedMotion` branch. [Accessibility](https://motion.dev/docs/react-accessibility) · [Gestures](https://motion.dev/docs/react-gestures)

**Evidence.** The exact queue example type-checked and ran in an isolated Chromium caller with 15.0.2 and React/DOM 19.3.1. Reversing the list produced a displaced frame under normal motion and none under reduced motion. Rapid removal/restoration settled on the expected records and keyboard focus stayed on the surviving control. Verify independently for layout projection across routes, drag, scroll, production performance and SSR. The analytical fixture uses an unanimated plot.
