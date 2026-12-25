---
type: property
interface: ISMCornerReliefData
member: AddFilletedCorners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.AddFilletedCorners

Gets and sets whether to fillet the corner relief corners.

## Signature

```csharp
System.Boolean AddFilletedCorners {get; set;}
```

## Return Value

True to fillet the corner relief corners, false to not

## Remarks

This property is valid only if ISMCornerReliefData::ReliefType is set to swCornerReliefType_e.swCornerRectangularRelief.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)

## See Also

- `ISMCornerReliefData.CornerFilletDiameter`
