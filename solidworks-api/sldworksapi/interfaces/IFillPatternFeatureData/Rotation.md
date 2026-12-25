---
type: property
interface: IFillPatternFeatureData
member: Rotation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.Rotation

Gets or sets the counterclockwise rotation of the seed instance of this fill pattern feature.

## Signature

```csharp
System.Double Rotation {get; set;}
```

## Return Value

Counterclockwise rotation of the seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut

And:
- IFillPatternFeatureData::CreateSeedCutType is set to one of the following:
  - swCreateSeedCutType_e.swCreateSeedCutDiamond
  - swCreateSeedCutType_e.swCreateSeedCutPolygon
  - swCreateSeedCutType_e.swCreateSeedCutSquare

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
