---
type: property
interface: IFillPatternFeatureData
member: InnerRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.InnerRadius

Gets or sets the radius of the circle that inscribes the polygon-cut seed instance of this fill pattern feature.

## Signature

```csharp
System.Double InnerRadius {get; set;}
```

## Return Value

Radius of circle inscribing the polygon-cut seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut
- IFillPatternFeatureData::CreateSeedCutType = swCreateSeedCutType_e.swCreateSeedCutPolygon

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
