---
type: enum
name: swSmartDimensionDirection_e
docset: swconst
member_count: 4
categories: [constants]
---

# swSmartDimensionDirection_e

Smart dimension extension line directions or rapid dimensioning selector quadrants.

## Values

| Member | Value | Description |
|---|---|---|
| `swSmartDimensionDirection_Down` | 3 |  |
| `swSmartDimensionDirection_Left` | 2 |  |
| `swSmartDimensionDirection_Right` | 0 |  |
| `swSmartDimensionDirection_Up` | 1 |  |

## Remarks

In parts, this enumerator is used to specify the extension line that is needed to unambiguously define the angle to dimension. In the user interface, a direction manipulator appears during dimensioning if selected entities do not fully specify the angle to dimension. This enumerator specifies the directions of that manipulator.

In drawings that have Rapid dimensioning turned on, this enumerator may be used to specify the quadrant or side of the entities to which to add the display dimension.

See IModelDocExtension::AddDimension.
