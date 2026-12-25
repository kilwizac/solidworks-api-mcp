---
type: property
interface: ICurveDrivenPatternFeatureData
member: BodyPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP4
categories: [features, geometry]
readonly: false
---

# ICurveDrivenPatternFeatureData.BodyPattern

Gets or sets whether to base this curve-driven pattern feature on bodies or features and faces.

## Signature

```csharp
System.Boolean BodyPattern {get; set;}
```

## Return Value

True for bodies, false for features and faces

## Remarks

If this property is:
- True, use ICurveDrivenPatternFeatureData::PatternBodyArray to specify the seed bodies to pattern.
- False, use ICurveDrivenPatternFeatureData::PatternFaceArray or ICurveDrivenPatternFeatureData::PatternFeatureArray to specify the face or feature seeds to pattern.

## Availability

SOLIDWORKS 2015 SP4, Revision Number 23.4

## See Also

- `ICurveDrivenPatternFeatureData.PatternElement`
- `ICurveDrivenPatternFeatureData.IGetPatternBodyArray`
- `ICurveDrivenPatternFeatureData.IGetPatternFaceArray`
- `ICurveDrivenPatternFeatureData.IGetPatternFeatureArray`
- `ICurveDrivenPatternFeatureData.ISetPatternBodyArray`
- `ICurveDrivenPatternFeatureData.ISetPatternFaceArray`
- `ICurveDrivenPatternFeatureData.ISetPatternFeatureArray`
