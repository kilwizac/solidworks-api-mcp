---
type: property
interface: IFillPatternFeatureData
member: OuterRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.OuterRadius

Gets or sets the radius of the circle that circumscribes the polygon-cut seed instance of this fill pattern feature.

## Signature

```csharp
System.Double OuterRadius {get; set;}
```

## Return Value

Radius of circle circumscribing the polygon-cut seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut
- IFillPatternFeatureData::CreateSeedCutType = swCreateSeedCutType_e.swCreateSeedCutPolygon

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
