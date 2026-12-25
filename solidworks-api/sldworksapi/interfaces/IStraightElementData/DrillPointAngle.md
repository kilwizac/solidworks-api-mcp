---
type: property
interface: IStraightElementData
member: DrillPointAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightElementData.DrillPointAngle

Gets or sets the drill point angle of this straight hole element.

## Signature

```csharp
System.Double DrillPointAngle {get; set;}
```

## Return Value

Drill point angle

## Remarks

This property is valid only if IStraightElementData::EndShape is set to swEndShape_e.swEndShape_DrillPoint and IStraightElementData::DrillPointAngleOverride is set to true.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
