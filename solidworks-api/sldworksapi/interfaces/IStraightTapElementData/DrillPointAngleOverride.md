---
type: property
interface: IStraightTapElementData
member: DrillPointAngleOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightTapElementData.DrillPointAngleOverride

Gets or sets whether to override the drill point angle of this straight tap hole element.

## Signature

```csharp
System.Boolean DrillPointAngleOverride {get; set;}
```

## Return Value

True to override the drill point angle, false to not

## Remarks

This property is valid only if IStraightTapElementData::EndShape is set to swEndShape_e.swEndShape_DrillPoint.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IStraightTapElementData.DrillPointAngle`
