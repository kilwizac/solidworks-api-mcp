---
type: property
interface: IAdvancedHoleElementData
member: OffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.OffsetDistance

Gets or sets the offset distance for this Advanced Hole element.

## Signature

```csharp
System.Double OffsetDistance {get; set;}
```

## Return Value

Offset distance (see Remarks)

## Remarks

This property is valid only when IAdvancedHoleElementData::EndCondition is set to swEndConditions_e.swEndCondOffsetFromSurface.

You can set this property only if this hole element's corresponding property is set to false:
- ICounterboreElementData::UseStandardDepth
- ICountersinkElementData::UseStandardDepth
- ITaperedTapElementData::UseStandardDepth

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IAdvancedHoleElementData.OffsetReverseDirection`
- `IStraightTapElementData.Equation`
