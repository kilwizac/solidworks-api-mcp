---
type: enum
name: swAutodimMark_e
docset: swconst
member_count: 4
categories: [constants]
---

# swAutodimMark_e

Selection mark values. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swAutodimMarkEntities` | 1 | Sketch entities to autodimension when swAutodimEntitiesSelected is passed as the entitiesToDimension argument to ISketch::AutoDimension2 |
| `swAutodimMarkHorizontalDatum` | 2 | Sketch entities to autodimension when swAutodimEntitiesSelected is passed as the entitiesToDimension argument to ISketch::AutoDimension2 |
| `swAutodimMarkOriginDatum` | 8 | Unique datum for the origin dimension scheme. Datum must be either a sketch point or a vertical sketch line. |
| `swAutodimMarkVerticalDatum` | 4 | Unique datum for the horizontal dimension scheme; datum must be either a sketch point or a vertical sketch line |

## Remarks

These values are passed by IModelDocExtension::SelectByID2.
