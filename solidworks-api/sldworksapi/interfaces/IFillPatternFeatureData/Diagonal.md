---
type: property
interface: IFillPatternFeatureData
member: Diagonal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.Diagonal

Gets or sets the length of the diagonal of a diamond-cut seed instance of this fill pattern feature.

## Signature

```csharp
System.Double Diagonal {get; set;}
```

## Return Value

Length of the diagonal of a diamond-cut seed instance

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut
- IFillPatternFeatureData::CreateSeedCutType = swCreateSeedCutType_e.swCreateSeedCutDiamond

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
