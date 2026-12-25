---
type: property
interface: IStraightElementData
member: DrillPointAngleOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightElementData.DrillPointAngleOverride

Gets or sets whether to override the drill point angle of this straight hole element.

## Signature

```csharp
System.Boolean DrillPointAngleOverride {get; set;}
```

## Return Value

True to override the drill point angle, false to not

## Remarks

This property is valid only if IStraightElementData::EndShape is set to swEndShape_e.swEndShape_DrillPoint.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IStraightTapElementData.DrillPointAngle`
