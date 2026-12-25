---
type: enum
name: swSketchSegments_e
docset: swconst
member_count: 6
categories: [constants]
---

# swSketchSegments_e

Types of ISketchSegment objects.

## Values

| Member | Value | Description |
|---|---|---|
| `swSketchARC` | 1 |  |
| `swSketchELLIPSE` | 2 |  |
| `swSketchLINE` | 0 |  |
| `swSketchPARABOLA` | 5 |  |
| `swSketchSPLINE` | 3 |  |
| `swSketchTEXT` | 4 |  |

## Remarks

Based on these types, you can obtain the appropriate derived class (that is, ISketchLine, ISketchArc, and so on) and call the appropriate derived class functions.
