# SURTAD website: scroll brief

**Derived from the approved SURTAD design canvas, not interviewed.** The look, copy,
structure and interactions come from that design. Only the scroll motion was
authored, within the brief "use GSAP for animation and scroll-craft for slick scroll".

## Grammar

A service business's marketing page with working tools in it (studio, filters, form).
The design fixes the section order, so motion layers onto the existing structure.
There is no continuous camera flight, and `pin` is used once, for the peak.

## Feeling curve

| Act | Feeling | What causes it |
|---|---|---|
| Hero | Recognition | The headline names both trades. Words rise, then the two "doors" arrive. On scroll, four planes separate: photo settles, card rides forward, headline recedes |
| What we make | Calm confidence | A quiet white section. Cards deal in. The tab is linked to the hero doors |
| **Window studio (peak)** | **Delight, then control** | The section pins and the window opens under your scroll onto daylight. Then the controls are yours, and any window type you pick opens the same way |
| Recent projects | Proof | Real jobs, filterable, with a short deal-in on each filter change |
| How a job runs | Order | Six rules draw themselves left to right as you read down |
| One team / FAQ | Trust | Still sections. The only motion is the FAQ answer unfolding |
| Tell us what you're building | Resolve | The contact card settles into place, its corners easing from 48px to 28px, then holds. Nothing fades away |

**Peak, as a visitor would put it:** "I scrolled and the window slid open onto the
garden, then I made it a bronze casement and it swung open instead."

**It's the site where** you design your window and watch it open before asking for a quote.

**Authored stillness:** the Team and FAQ sections are deliberately motionless
between the drawn rules and the close, so the ending has room to land.

## Score

| Beat | Device | Why |
|---|---|---|
| Hero | Layered parallax and an intro stagger | Depth from different rates, not a single moving image |
| Services | Reveal and stagger | A calm beat before the peak |
| Studio | `pin` plus a scrubbed custom property (`--open`) | The only pin. It gets the most scroll room (+110% of the viewport) |
| Projects | Batch reveal, then a deal-in on filter | Answers the visitor's input |
| Process | Scrubbed `scaleX` on the rules | Sequence you can feel |
| Close | Scrubbed settle that then holds | The ending resolves |

## Rules kept

- No scroll cues, no section counters, no em dashes in visible copy.
- Reduced motion turns off Lenis, the pin, the parallax and the reveals. Content stays complete and static.
- Phones: no pin. The studio window opens as it passes through the viewport, card grids become swipe rails, and the hero planes travel less.
- Only `transform`, `opacity` and one inherited custom property are animated.
