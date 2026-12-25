---
type: property
interface: IAdvancedHoleElementData
member: OffsetReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.OffsetReverseDirection

Gets or sets whether to reverse the offset direction for this Advanced Hole element.

## Signature

```csharp
System.Boolean OffsetReverseDirection {get; set;}
```

## Return Value

True to reverse the offset direction, false to not

## Remarks

This property is valid only when IAdvancedHoleElementData::EndCondition is set to swEndConditions_e.swEndCondOffsetFromSurface.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IAdvancedHoleElementData.OffsetDistance`
