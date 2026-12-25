---
type: property
interface: IFillPatternFeatureData
member: CreateSeedCutPolygonSides
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.CreateSeedCutPolygonSides

Gets or sets the number of sides in a polygon-cut seed instance of this fill pattern feature.

## Signature

```csharp
System.Int32 CreateSeedCutPolygonSides {get; set;}
```

## Return Value

Number of sides in a polygon-cut seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut
- IFillPatternFeatureData::CreateSeedCutType = swCreateSeedCutType_e.swCreateSeedCutPolygon

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
