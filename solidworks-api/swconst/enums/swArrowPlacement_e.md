---
type: enum
name: swArrowPlacement_e
docset: swconst
member_count: 3
categories: [constants]
---

# swArrowPlacement_e

Smart arrow placement.

## Values

| Member | Value | Description |
|---|---|---|
| `swArrowPlacementLegacy` | 0 | Vary Smart arrow placement as in SOLIDWORKS 2012 and earlier (see Remarks) |
| `swArrowPlacementSmartArrowFollowText` | 1 |  |
| `swArrowPlacementSmartArrowRemainAttachedToArc` | 2 |  |

## Remarks

In SOLIDWORKS 2012 and earlier, Smart arrows sometimes:
- Remained on the far side of an arc when moved to its other side.
- Were attached to an extension line.
- Pointed out to space.
- Were placed on the part.
