---
type: property
interface: IFillPatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.PatternFeatureArray

Gets or sets the array of features to pattern in this fill pattern feature.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Array of IFeatures to pattern

## Remarks

This property is valid only if IFillPatternFeatureData::PatternElement is swPatternElementSelection_e.swFeatureFaces.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
