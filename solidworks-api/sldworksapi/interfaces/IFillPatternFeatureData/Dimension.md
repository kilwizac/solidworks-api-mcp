---
type: property
interface: IFillPatternFeatureData
member: Dimension
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions, features]
readonly: false
---

# IFillPatternFeatureData.Dimension

Gets or sets the length of a side of a diamond-cut or square-cut seed instance of this fill pattern feature.

## Signature

```csharp
System.Double Dimension {get; set;}
```

## Return Value

Length of side of diamond-cut or square-cut seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut
- IFillPatternFeatureData::CreateSeedCutType is set to one of the following:
  - swCreateSeedCutType_e.swCreateSeedCutDiamond
  - swCreateSeedCutType_e.swCreateSeedCutSquare

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
