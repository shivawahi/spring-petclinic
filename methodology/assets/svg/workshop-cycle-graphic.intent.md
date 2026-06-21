---
diagram: workshop-cycle-graphic
source-png: methodology/assets/png/workshop-cycle-graphic.png
canonical-svg: methodology/assets/svg/workshop-cycle-graphic.svg
intent-source: methodology/assets/mermaid/workshop-cycle-graphic.mmd
version: 1.11
---

# Intent: Workshop Cycle Graphic

This document describes the **authorial intent** of the Workshop Cycle Graphic.
It is the reference for anyone restyling, recreating, or exporting this diagram.
Styling may change freely; the relationships and directionality below must be preserved.

## What this diagram communicates

The AIRE Build methodology operates as a repeating **Build Cycle**, fed by an
upstream **Discovery** phase and producing a downstream **Deployment** with each
iteration. The diagram makes three things visually explicit:

1. **Discovery is an input** — it feeds scope and artifacts into the Build Cycle; the quality and completeness of Discovery inputs directly determines the quality and fidelity of Deployment outputs
2. **The Build Cycle is a structured forcing function** — it brings the right human actors together in an intensive, time-boxed engagement designed to produce significant outputs and artifacts very quickly
3. **Deployment is an output** — each completed cycle produces production-ready artifacts; completion is artifact-driven, not calendar-driven

### What the diagram does not show — but must be understood

The diagram shows the _structure_ of the methodology, not its _cadence_ or _decision logic_. Important operational context not visible in the diagram:

- **Pacing between cycles is deliberate.** The high-intensity nature of the Build Cycle means participants may need time to cool down, catch up on other work, or consolidate artifacts before starting another cycle. The next cycle begins when participants are ready — not automatically.
- **The cycle is repeatable but not continuous.** Participants may proceed immediately to another Build Cycle, pause deliberately, or determine that all intended outputs are complete and no further cycles are needed.
- **The outer loop is also repeatable.** The full Discovery → Build Cycle → Deployment sequence may itself be repeated when a new engagement or a new phase of scope begins.
- **Artifact completion drives decisions.** The decision to continue, pause, or stop is based on whether the desired Discovery inputs are fulfilled and Deployment artifacts are created — not on elapsed time or a fixed number of cycles.

## Directed flow — the most important visual element

Directed flow is conveyed by the **spatial relationship between the thick shapes**,
not by thin connector lines. The diagram is built from four chevron arrow shapes:

| Shape                  | Description                                                   |
| ---------------------- | ------------------------------------------------------------- |
| Left straight chevron  | Discovery phase — full-width horizontal arrow pointing right  |
| Right straight chevron | Deployment phase — full-width horizontal arrow pointing right |
| Left arc chevron       | One of two arc chevrons forming the Build Cycle ring          |
| Right arc chevron      | The other arc chevron forming the Build Cycle ring            |

### Arc chevron naming reference

The two arc chevrons are referred to by multiple names in this document and in SVG
source comments. All three conventions refer to the same two shapes:

| Canonical name             | Also called           | SVG element order   | Phase labels carried                    |
| -------------------------- | --------------------- | ------------------- | --------------------------------------- |
| Plan/Prepare arc           | Right-side arc, Arc 1 | First arc `<path>`  | Plan (~35°), Prepare (~320°)            |
| Build Workshop/Wrap Up arc | Left-side arc, Arc 2  | Second arc `<path>` | Build Workshop (~220°), Wrap Up (~145°) |

- **Canonical names** (Plan/Prepare arc, Build Workshop/Wrap Up arc) are preferred
  when describing diagram content or intent.
- **Positional names** (Right-side arc, Left-side arc) describe visual position on screen.
- **SVG order names** (Arc 1, Arc 2) refer to element order in the SVG file and are
  used in SVG author notes and code comments.

### Connection pattern — visible and implied

The two arc chevrons overlap each other at the bottom of the ring. This overlap
creates the **solid ring appearance** — there is no visible gap between the two arc
chevrons at the bottom. At the **top** (12 o'clock), the Right arc chevron's
arrowhead flows into the Left arc chevron's tail, showing the counterclockwise
direction. Any visible seam at this junction is a styling artifact, not an
intentional opening.

The straight chevrons (Discovery and Deployment) pass **behind/under** the ring.
The ring's teal shape sits on top of the yellow arrows, covering the center. The
yellow arrows are visible on either side of the ring where the ring does not cover them.

The directed connection:

| Shape                     | Connects to                 | Visibility                                                                 |
| ------------------------- | --------------------------- | -------------------------------------------------------------------------- |
| Discovery (left straight) | Right arc chevron           | **Visible** — drawn with a smoothing straight-line segment at the junction |
| Right arc chevron         | Left arc chevron            | Continuous ring flow (CCW, arrowhead at top junction)                      |
| Left arc chevron          | Deployment (right straight) | **Implied** — hidden behind the arc overlap at the bottom                  |

**The asymmetry between visible and implied connections is deliberate.** The
Discovery → Right arc chevron junction is explicitly drawn: the viewer can see
the yellow arrow tip feeding into the teal arc with a short straight-line segment
smoothing the transition. The Left arc chevron → Deployment junction has a
similar straight-line segment, but it is **hidden behind the overlap** of the
two arcs at the bottom of the ring.

**Smoothing segment** — the straight face of an arc chevron at the point where it
meets a straight arrow tip. At the Discovery junction this face appears
**approximately horizontal** to the viewer because the arc's outer edge at that
x-position is close in height to the arrow tip. The equivalent face on the
Deployment side is structurally identical but hidden behind the arc overlap at the
bottom of the ring.

### Smoothing segment — implementation

The smoothing segment is implemented as a separate teal rectangle (`<rect>`) that
bridges the shortened straight arrow tip to the ring's outer boundary. The
Discovery arrow is shortened so its tip does not reach the ring; the teal rectangle
fills the gap, creating the appearance of a continuous teal surface from the arrow
notch into the arc.

This creates three logically connected shapes that form one visual flow unit:

> **Discovery arrow (yellow chevron) → Smoothing segment (teal rect) → Plan/Prepare arc (teal arc chevron)**

Even though these are three separate SVG elements, they read as a single continuous
entry path from Discovery into the Build Cycle. The smoothing segment's width is an
approximate match to the PNG and may need visual tuning.

**Implementation choice — separate shapes vs. unified compound path:**

An alternative implementation would merge all three into a single `<path>` element
using compound path commands (M/L/A/Z). This is technically valid SVG but makes
the path harder to read and independently adjust. The current implementation uses
separate shapes because:

- The smoothing segment width requires independent tuning
- The arc chevron geometry is complex; coupling it to the arrow path makes edits fragile
- The logical relationship (one flow unit) is captured here in intent, not in SVG structure

> **Note for SVG authors:** The smoothing segment spans the **full width of the
> Discovery arrow** (left edge at canvas margin, right edge at ring horizontal center
> x=470). It is drawn **behind** the Discovery arrow in SVG element order — the yellow
> arrow sits on top, masking the left portion. The visible teal region is from the
> Discovery arrow tip to x=470 (ring center). The segment height matches the ring band
> thickness (top = ring inner bottom, bottom = ring outer bottom) so its top white border
> merges with the ring's inner circle edge.
>
> **Right edge — no white border:** The smoothing segment's right edge (x=470, where it
> meets Arc 1) carries no white border — same open-path technique as the arrowhead base.
> The border is implemented as a separate `<path>` (drawn after Arc 2) that traces top →
> left → bottom only, stopping without closing. This creates a seamless teal transition
> from the smoothing segment into Arc 1, matching the Arc 1 → Arrowhead treatment at
> the top of the ring.

This creates a **productive ambiguity**: the viewer's eye sees flow enter the
ring explicitly, but must infer how flow exits. The brain fills in the hidden
connection based on the viewer's own understanding of what happens between
Build Cycle completion and Deployment. This visual gap maps directly to the
operational realities described in "What the diagram does not show" above —
pacing is deliberate, the cycle may repeat before deploying, and artifact
completion (not calendar time) drives the transition. The diagram invites the
viewer to fill in those details rather than prescribing them.

At the top of the ring (270°/12 o'clock), a standalone **arrowhead** sits at the ring's
vertical centerline, pointing **counterclockwise** (left), showing the direction of the
Build Cycle loop.

### Arc arrowhead — shape and intent

The arrowhead is a **5-point chevron** matching the Discovery and Deployment arrows in
type and shape: same wing extension proportions, same tip projection style. It has no
rectangular body — it is a pure arrowhead shape (wing tips → tip → wing tips only).

The arrowhead creates a **seamless visual flow** from Arc 1 (Plan/Prepare arc) into
Arc 2 (Build Workshop/Wrap Up arc):

- **Arc 1 ends at 270°** (ring vertical centerline, x=470)
- **Arrowhead base sits at 270°**, flush with Arc 1's end — drawn on top of Arc 2
- **Arc 2 starts at 270°**, beneath the arrowhead

The arrowhead **overlaps Arc 2** (drawn on top of it). This mirrors the Discovery →
smoothing segment relationship: the arrowhead covers the beginning of Arc 2 just as
the Discovery arrow covers the left portion of the smoothing segment.

**Base edge — no white border:** All chevron shapes carry a white border
(`stroke="#FFFFFF" stroke-width="2"`), but the arrowhead's base edge (the flat right
side at x=470, where it meets Arc 1) is left **unbordered**. This is implemented as an
open `<path>` drawn on top of the fill polygon — the path traces the three chevron sides
only and stops without closing, so no line is drawn across the base. The result: Arc 1
and the arrowhead read as one continuous shape with no visible separation; the white
border only appears on the three exposed chevron sides facing Arc 2.

> **Note for SVG authors:** The specific start/end angles and overlap geometry of the
> two arc chevrons should be verified against the original PNG. The key constraints are:
> (1) the bottom of the ring appears **solid and closed**, not open;
> (2) the Discovery → Right arc chevron junction is **visible** with a smoothing segment;
> (3) the Left arc chevron → Deployment junction is **hidden** behind the overlap;
> (4) the yellow arrows should be visible on either side of the ring but NOT in a wide
> open gap at the bottom center.
>
> **Geometric anchor — bottom overlap:** The overlap between the two arc chevrons is
> centered at the **6 o'clock position (bottom of the ring)**. The exact angular extent
> of the overlap is an implementation detail — the functional test is that **no yellow
> arrow is visible through a gap at the bottom of the ring**. Because the arcs are drawn
> on top of the yellow arrows, the overlap does not need to be perfectly tight to satisfy
> this constraint.
>
> **Angle convention note:** This document uses clock-face positions (12 o'clock = top,
> 6 o'clock = bottom) as the primary spatial reference. SVG arc implementations
> typically use standard trig angles with a y-down coordinate system, where
> **0° = 3 o'clock, 90° = 6 o'clock (bottom), 180° = 9 o'clock, 270° = 12 o'clock
> (top)**. An earlier version of this note stated the bottom overlap as "180°" — that
> was clock-face shorthand, not an SVG trig angle. In SVG trig convention, the geometric
> bottom is **90°**. Use 90° (not 180°) when computing arc endpoints in SVG.

**Any restyled version must preserve this spatial directionality and the visible/implied asymmetry.**

## The four Build Cycle phases

The ring flows **counterclockwise** (arrowhead at 12 o'clock pointing into next arc).
Phase sequence and positions:

| Phase          | Position on ring    | Description                                                         |
| -------------- | ------------------- | ------------------------------------------------------------------- |
| Prepare        | Upper-right (~320°) | Review scope, analyze docs, create loose agenda                     |
| Build Workshop | Upper-left (~220°)  | 2 full days / 4 half days, intensive stakeholder engagement         |
| Wrap Up        | Lower-left (~145°)  | Fix loose ends, organize docs, prepare for deployment               |
| Plan           | Lower-right (~35°)  | Agree scope/outcome, determine stakeholders, schedule next workshop |

## Discovery and Deployment arrows

Both are **full-width right-pointing chevron arrows** that form a **horizontal
supporting plane at the bottom of the ring**. The ring is the dominant centered
element; the arrows sit below and behind it, visually grounding the diagram. The
arrows pass behind the ring and emerge on either side — the ring's lower portion
overlaps and covers the middle section of both arrows.

**Vertical alignment principle:** The arrow body height matches the **ring band
thickness** — the same 50px span as the ring band at 6 o'clock:

- **Top** y = ring inner bottom (center + inner R) — the top white border of the
  arrows and smoothing segment merges naturally with the ring's inner circle edge
- **Bottom** y = ring outer bottom (center + outer R) — flush bottom grounds the
  diagram as a supporting plane

This alignment means the arrows and smoothing segment read as a continuation of the
ring band at the bottom, not as a floating element below it.

The two arrows are positioned symmetrically about the ring center (x=470):

- **Discovery** (left) — left tail at x=80 (inset from canvas edge to leave room for the
  Discovery label at x=10); tip shortened to meet the smoothing segment. The smoothing
  segment bridges Discovery's tip to the ring outer boundary, then teal continues to
  x=470 (ring center) beneath the arc.
- **Deployment** (right) — left edge at x=470 (ring horizontal center, mirroring where
  the smoothing segment ends); right tip at x=860 (inset from canvas right edge to leave
  room for the right-anchored Deployment label at x=930).

Both arrows carry a **white stroke** (`stroke="#FFFFFF" stroke-width="2"`). The prior
dark yellow stroke is replaced with white to create clean visual separation between the
yellow arrow fill and adjacent teal shapes.

The arrows are intentionally similar in shape and color (pale yellow / `#FDFCE8`)
to show they are the same kind of artifact: phase markers in a linear timeline
that the Build Cycle loop sits between.

## What is safe to change across versions

- Color of the ring (shade of teal/mint)
- Ring thickness and inner/outer radius
- Font sizes and label positioning
- Arrow fill color and border weight
- Canvas dimensions and overall scale
- Whether diagrams or brand assets are embedded

## What must be preserved across versions

- Counterclockwise ring direction (arrowhead at top pointing into next arc)
- Ring appears **closed/solid at the bottom** — the two arc chevrons overlap to cover it
- Spatial flow: Discovery (left) → ring → Deployment (right), expressed by position not labels
- **Visible/implied asymmetry**: Discovery → Right arc chevron junction is drawn; Left arc chevron → Deployment junction is hidden behind overlap
- Drawing order: straight yellow chevrons behind, teal arc chevrons on top
- All four phase labels and their approximate clock positions
- The visual hierarchy: ring is dominant, straight chevrons are subordinate
- Descriptive subtitle text per phase (methodology content, not decoration)

## Alternatives

See `methodology/assets/svg/alternatives/` for versioned variants:

| File                                          | Description                                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `workshop-cycle-graphic--v1-stroke-ring.svg`  | First pass — thin stroke arc with filled circle background                               |
| `workshop-cycle-graphic--v2-donut-ring.svg`   | Second pass — filled donut (`stroke-dasharray` circle), closed ring                      |
| `workshop-cycle-graphic--v3-arc-chevrons.svg` | Current canonical — two open-bottom arc chevrons, matches OmniGraffle original structure |

The **original PNG** (`methodology/assets/png/workshop-cycle-graphic.png`) remains
the highest-fidelity reference for authorial intent and original presentation style.

## Revision history

| Version | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.0     | Initial intent capture — described ring as stroke arc with thin connector lines                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.1     | Corrected to describe four-chevron architecture (two straight + two arc); removed connector lines as intent-carrying elements; added alternatives table                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.2     | Corrected arc chevron overlap: ring bottom is solid (arcs overlap), not open. Corrected arrow width: full-width, not short. Added connection pattern table and note for SVG authors. Versioning header added.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.3     | Distinguished visible vs. implied connections: Discovery → Right arc chevron is explicitly drawn (visible junction with smoothing segment); Left arc chevron → Deployment is hidden behind overlap (productive ambiguity). Linked implied connection to "does not show" section. Updated SVG author note with four key constraints.                                                                                                                                                                                                                                                                                                                                                                          |
| 1.4     | Added geometric anchor to SVG author note: bottom overlap is centered at 180° (6 o'clock); functional test is no visible gap, not a precise angle boundary.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.5     | Corrected angle convention in SVG author note: "180°" in v1.4 was clock-face shorthand. In SVG trig (0°=right, y-down), the geometric bottom is **90°**, not 180°. Added explicit angle convention note to prevent future misimplementation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.6     | Added arc chevron naming reference table (canonical: Plan/Prepare arc, Build Workshop/Wrap Up arc; with Right-side arc/Left-side arc and Arc 1/Arc 2 as cross-references). Added smoothing segment definition. Added spatial relationship note to Discovery/Deployment arrows section.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.7     | Corrected smoothing segment definition: removed incorrect claim that junction is at "arrow centerline height." Added vertical alignment principle: arrow body bottom ≈ ring outer bottom (6 o'clock) — that flush bottom is what grounds the diagram visually, not the centerline.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.8     | Added smoothing segment implementation section: separate teal `<rect>` element bridging shortened Discovery arrow to ring outer boundary. Documented Discovery arrow → smoothing segment → Plan/Prepare arc as one logical flow unit despite separate SVG elements. Documented implementation choice (separate shapes vs. compound path) and rationale.                                                                                                                                                                                                                                                                                                                                                      |
| 1.9     | Arc arrowhead redesigned: triangle replaced with 5-point chevron matching Discovery/Deployment type and shape, positioned at 270° (ring vertical centerline). Arrowhead overlaps Arc 2 for seamless Arc 1 → Arrowhead flow; base edge carries no white border (open `<path>` technique). White stroke (`#FFFFFF` stroke-width=2) applied to all chevron shapes, replacing dark yellow. Smoothing segment extended to span full Discovery arrow width, drawn behind Discovery arrow. Deployment arrow left edge set to x=470 (ring center), right tip mirrors Discovery's canvas margin.                                                                                                                      |
| 1.10    | Arrow and smoothing segment height set to match ring band thickness (top = ring inner bottom, bottom = ring outer bottom). Top white border now merges with ring inner circle edge. Smoothing segment right edge (x=470) carries no white border — open path technique omits closing segment, creating seamless teal transition into Arc 1. Updated vertical alignment principle to reflect band-height matching intent.                                                                                                                                                                                                                                                                                     |
| 1.11    | Callout connector and label pass to match PNG reference. Discovery left tail moved from x=10 to x=80; Deployment right tip moved from x=930 to x=860 — both inset to free canvas edges for labels. Discovery label repositioned to x=10 (left edge); Deployment label right-anchored (`text-anchor="end"`) at x=930 (right edge). All six connector lines converted from single straight diagonals to bent two-segment polylines: a horizontal segment from the label, then an angled segment to the dot on the ring or arrow. Wrap Up and Plan labels raised 30px (y=252→222) to clear the arrow band. Discovery/Deployment connector endpoints raised and centered horizontally over their label headings. |

> Full diff history available via `git log -- methodology/assets/svg/workshop-cycle-graphic.intent.md`
