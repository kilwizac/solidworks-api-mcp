---
type: property
interface: IFillPatternFeatureData
member: GeometryPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.GeometryPattern

Gets or sets whether to create this fill pattern using an exact copy of the seed feature.

## Signature

```csharp
System.Boolean GeometryPattern {get; set;}
```

## Return Value

True to create the pattern using an exact copy of the seed feature, false to solve individual instances of the seed feature

## Remarks

This property is valid only if IFillPatternFeatureData::PatternElement is swPatternElementSelection_e.swFeatureFaces.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
