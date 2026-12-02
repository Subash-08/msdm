# MSDM motion handbook

Choose one entrance per visual group. Use interaction feedback when it signals a state change. Keep the navbar steady so it remains predictable while visitors scroll.

| Motion | Use | Avoid |
| --- | --- | --- |
| Fade in | Interior page intros, footer, quiet supporting copy | Hiding content until JS loads |
| Fade out | Dismissed transient menus and status messages | Fading ordinary content away on scroll |
| Fade up | Headings, cards and accordion rows | Long vertical travel |
| Fade from left or right | A two-column composition, such as About or Contact | Sideways movement on narrow screens |
| Fade down | Opening dropdowns or mobile navigation | Applying to the whole sticky header |
| Stagger | Repeated cards or rows in reading order | Delaying the end of a long grid |
| Small scale | Image entrance or button press | Pulsing CTAs or zooming paragraphs |
| Lift and arrow nudge | Hover and keyboard feedback on cards and links | Relying on hover to expose required information |
| Disclosure reveal | FAQs, steps and industry details | Overriding native keyboard or focus behavior |
| Carousel transition | A user-selectable item changing | Moving focus or running without a pause control |
| Scroll progress | Showing progress on a long page | Scroll hijacking, pinning or forcing an animation to finish |
| Pointer response | Small motion in the hero image on precise pointers | Touch, reduced motion or 3D tilt |
| Clip or mask reveal | Optional visual accent on an image | Clipping text, controls or focus outlines |
| Crossfade | Optional for a stable-size visual that swaps | Showing two interactive states together |

| Existing component | Selected motion |
| --- | --- |
| Homepage hero | Existing timed text sequence, mild image entrance and mouse-only photo response |
| Service heroes | Sequenced heading and action, photo scale, and a short stagger across the three lower cards |
| Service focus and process | Paired text and image reveals, with native process accordions |
| Case studies and blog | Image-led cards, short filter transitions, and text reveals within project and article sections |
| Who we are | Staggered text and a vertical crop reveal on the photo, followed by the location caption |
| Industry insights | Staggered heading, card entrance, and a short text slide and image wipe when a tab changes |
| Planning and results | Staggered text, a masked dashboard reveal, and side entrances for the two overlaid cards |
| About page | Sequenced hero copy, paired section reveals, native principle accordions and keyboard-enabled process tabs |
| Working process | One scroll entrance for the tab group and a short transition when changing steps |
| Example briefs, articles, FAQ and discovery banner | Staggered text and card entrances. Article images reveal within their frames |
| Services on homepage, service index, blog cards, industry cards and process steps | Fade up in DOM order. Use light hover feedback on clickable cards |
| Interior page intros and footer | Fade in once |
| Contact form and accompanying copy | Paired side entrances and existing focus feedback |
| Desktop Services dropdown and mobile navbar | Short downward entrance. Mobile dismissal fades out where discrete CSS transitions are supported |
| FAQs, carousel and progress indicator | Existing disclosure, selected slide and scroll feedback |

## Implement a section

`styles/motion.css` owns the entrance tokens. Use `data-reveal="fade"`, `"up"`, `"left"`, `"right"`, `"text"` or `"image"`. Place `"text"` on individual headings or paragraphs and `"image"` on a decorative image frame. Put `data-stagger` on the direct parent of repeated reveal elements. The observer in `components/behavior/site-interactions.jsx` starts each reveal 48 pixels inside the viewport, leaving content visible at hydration alone. It also recognises existing `.reveal` markup. Entrances use about 760 ms, with delays increasing by 85 ms up to 340 ms. Interaction feedback is about 180 ms.

Keep content readable before JS, preserve focus order, and use opacity and small transforms. Honor reduced motion and leave the final state usable with animation disabled. Never attach both an entrance animation and its parent’s entrance to the same content group.

```jsx
<h2 data-reveal="fade">Services</h2>
<div data-stagger>
  <article data-reveal="up">First service</article>
  <article data-reveal="up">Second service</article>
</div>
```

## Prompt for future sections

> Implement [section and placement] in this repo. Read AGENTS.md, the relevant part of docs/motion.md, and only the company context or source data needed for the section. Preserve existing routes, actions and design tokens. Choose the smallest motion that explains the content or responds to a user action. Reuse data-reveal and data-stagger where appropriate. Keep layouts responsive and keyboard accessible, respect reduced motion, and report the motion selected and the checks run.

References for the choices above are [Framer Academy’s animation overview](https://www.framer.com/academy/lessons/framer-animations-overview), [Webflow’s responsive stagger demo](https://webflow.com/made-in-webflow/website/gsap-staggered-animation-update), and [Studio Suprasoul’s card hover study on Dribbble](https://dribbble.com/shots/24237659-Agency-landing-page-hover-interactions-Studio-Suprasoul).
