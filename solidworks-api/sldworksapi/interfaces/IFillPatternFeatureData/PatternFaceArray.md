---
type: property
interface: IFillPatternFeatureData
member: PatternFaceArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# IFillPatternFeatureData.PatternFaceArray

Gets or sets the array of faces to pattern in this fill pattern feature.

## Signature

```csharp
System.Object PatternFaceArray {get; set;}
```

## Return Value

Array of IFace2s to pattern

## Remarks

This property is valid only if IFillPatternFeatureData::PatternElement is swPatternElementSelection_e.swFeatureFaces.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
