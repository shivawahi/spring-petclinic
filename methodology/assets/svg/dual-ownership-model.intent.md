---
diagram: dual-ownership-model
canonical-svg: methodology/assets/svg/dual-ownership-model.svg
intent-source: methodology/assets/mermaid/dual-ownership-model.mmd
version: 1.0
---

# Intent: Dual Ownership Model

## What this diagram communicates

1. AIRE Build projects contain **two distinct types of intellectual property** with different ownership rules
2. **3Pillar Background IP** (methodology, framework, templates) is always retained by 3Pillar — clients receive a license, not ownership
3. **Client Work Product** (custom code, integrations, documentation) is owned by the client, conditional on full payment
4. The **license to Background IP** is non-exclusive, perpetual, royalty-free, and restricted to integrated use within the Work Product
5. Background IP **cannot be extracted, decoupled, or redistributed** separately from the delivered Work Product

## What the diagram does not show — but must be understood

- The MSA governs all terms; this diagram is a visual summary, not a legal instrument
- Payment-conditional ownership: until payment, 3Pillar retains rights to Work Product
- Non-standard MSA terms (joint ownership, open-source, government contracts) require Legal review
- File headers are the authoritative per-file record of IP type — directory conventions reinforce but do not replace headers

## Visual structure

**Layout:** Two-column comparison with a license arrow and a terms banner.

- **Left column (cyan):** 3Pillar Background IP — what it contains, who owns it, file header convention
- **Right column (teal):** Client Work Product — what it contains, conditional ownership, file header convention
- **Center arrow:** License relationship flowing left-to-right (3Pillar licenses to client)
- **Bottom banner (yellow):** Three license terms in equal columns — Non-exclusive, Integrated Use Only, No Extraction

**Color mapping:**

| Element               | Fill      | Stroke    | Semantic meaning              |
| --------------------- | --------- | --------- | ----------------------------- |
| Background IP box     | `#DFF3F8` | `#80DBEB` | Internal/process (cyan)       |
| Work Product box      | `#EAF7F3` | `#6CC4B0` | Output/deliverable (teal)     |
| License terms banner  | `#FCFCD3` | `#D4D03A` | Attention/terms (yellow)      |
| Connectors and labels | —         | `#4A5568` | Neutral connector (dark gray) |

## What's safe to change

- Exact item lists within each box (add/remove items as the methodology evolves)
- Font sizes and spacing for readability at different display sizes
- Badge corner radius and opacity
- Subtitle wording

## What must be preserved

- **Two-column structure** — the dual ownership concept requires visual parity between the two IP types
- **Ownership badges** — "always retained" (Background IP) and "upon full payment" (Work Product) are legally significant
- **License arrow direction** — left-to-right from 3Pillar to Client
- **Three license terms** — Non-exclusive, Integrated Use Only, No Extraction
- **"Cannot be extracted" restriction** on Background IP
- **Color semantic mapping** — cyan for Background IP, teal for Work Product, yellow for terms (matches all other AIRE Build diagrams)

## Geometry

- ViewBox: `0 0 880 460`
- Content width: 832px (24px side margins)
- Left box: `x=24, y=68, w=360, h=264`
- Right box: `x=496, y=68, w=360, h=264`
- Center gap: 112px (x=384 to x=496)
- Bottom banner: `x=24, y=348, w=832, h=92`
- Three term columns: centers at x=163, x=440, x=717

## Revision history

| Version | Date       | Changes                                                               |
| ------- | ---------- | --------------------------------------------------------------------- |
| 1.0     | 2026-03-29 | Initial draft — two-column layout with license arrow and terms banner |
