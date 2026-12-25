---
type: property
interface: IFillPatternFeatureData
member: SeedFeatureCenter
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.SeedFeatureCenter

Gets or sets the vertex or sketch point where to place the center of the seed cut feature of this fill pattern feature.

## Signature

```csharp
System.Object SeedFeatureCenter {get; set;}
```

## Return Value

Vertex or sketch point where to place the center of the seed cut feature

## Remarks

This property is valid only if IFillPatternFeatureData::FeaturesToPatternType = swFeaturesToPatternType_e.swFeaturesToPatternCreateSeedCut.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IFillPatternFeatureData.SeedFeatureCenterType`
