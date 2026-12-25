---
type: property
interface: ISMCornerReliefData
member: CornerFilletDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.CornerFilletDiameter

Gets and sets the diameter of the filleted corner.

## Signature

```csharp
System.Double CornerFilletDiameter {get; set;}
```

## Return Value

Diameter

## Remarks

This property is valid only if:
- ISMCornerReliefData::AddFilletedCorners is true,

- And -

- ISMCornerReliefData::ReliefType is set to swCornerReliefType_e.swCornerRectangularRelief.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
