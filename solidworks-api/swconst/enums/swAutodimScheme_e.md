---
type: enum
name: swAutodimScheme_e
docset: swconst
member_count: 4
categories: [constants]
---

# swAutodimScheme_e

Dimensioning schemes for ISketch::AutoDimension2 and IDrawingDoc::AutoDimension.

## Values

| Member | Value | Description |
|---|---|---|
| `swAutodimSchemeBaseline` | 1 | Use a baseline dimensioning scheme |
| `swAutodimSchemeCenterline` | 4 | Not supported in sketches or drawings; do not use |
| `swAutodimSchemeChain` | 3 | Use a chain dimensioning scheme |
| `swAutodimSchemeOrdinate` | 2 | Use an ordinate dimensioning scheme |

## Remarks

The horizontal and vertical dimension placements are specified independently using the HorizontalPlacement and VerticalPlacement parameters in the methods.
