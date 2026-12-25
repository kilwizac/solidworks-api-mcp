---
type: enum
name: swRayPtsResults_e
docset: swconst
member_count: 7
categories: [constants]
---

# swRayPtsResults_e

Types of intersections and whether the rays are entering or exiting the body when they hit. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swRayPtsResultsEDGE` | 4 | Edge hit |
| `swRayPtsResultsENTER` | 16 | Ray was entering body when it hit (optionally appears when swRayPtsOptsENTRY_EXIT is specified in the options argument to IModelDoc2::RayIntersections) |
| `swRayPtsResultsEXIT` | 32 | Ray was exiting body when it hit (optionally appears when swRayPtsOptsENTRY_EXIT is specified in the options argument to IModelDoc2::RayIntersections) |
| `swRayPtsResultsFACE` | 1 | Simple face hit |
| `swRayPtsResultsSILHOUETTE` | 2 | Grazing face hit |
| `swRayPtsResultsUnknown` | 0 | Unknown |
| `swRayPtsResultsVERTEX` | 8 | Vertex hit |
