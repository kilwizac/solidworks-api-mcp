---
type: property
interface: IFillPatternFeatureData
member: FeaturesToPatternType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.FeaturesToPatternType

Gets or sets the type of object to pattern in this fill pattern feature.

## Signature

```csharp
System.Int32 FeaturesToPatternType {get; set;}
```

## Return Value

Type of object to pattern as defined in swFeaturesToPatternType_e

## Remarks

| If this property is set to... | Then call... |
|---|---|
| swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut | IFillPatternFeatureData::CreateSeedCutType to get or set the type of seed cut to pattern |
| swFeaturesToPatternType_e.swFeaturesToPatternSelectedFeatures | IFillPatternFeatureData::PatternFeatureArray to get or set the array of features to pattern; IFillPatternFeatureData::PatternFaceArray to get or set the array of faces to pattern; IFillPatternFeatureData::PatternBodyArray to get or set the array of bodies to pattern |

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
