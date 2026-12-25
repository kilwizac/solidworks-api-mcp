---
type: property
interface: ICurveDrivenPatternFeatureData
member: PatternFaceArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# ICurveDrivenPatternFeatureData.PatternFaceArray

Gets or sets the list of faces to include in this curve-driven pattern feature.

## Signature

```csharp
System.Object PatternFaceArray {get; set;}
```

## Return Value

Array of pattern faces

## Remarks

This property is valid only if ICurveDrivenPatternFeatureData::BodyPattern is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetPatternFaceCount`
- `ICurveDrivenPatternFeatureData.IGetPatternFaceArray`
- `ICurveDrivenPatternFeatureData.ISetPatternFaceArray`
