---
type: property
interface: IFillPatternFeatureData
member: SeedCutFlipShapeDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.SeedCutFlipShapeDirection

Gets or sets whether to reverse the direction of the seed instance cut of this fill pattern feature.

## Signature

```csharp
System.Boolean SeedCutFlipShapeDirection {get; set;}
```

## Return Value

True to reverse the direction of the seed instance cut, false to not

## Remarks

This property is valid only if IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)

## See Also

- `IFillPatternFeatureData.CreateSeedCutType`
