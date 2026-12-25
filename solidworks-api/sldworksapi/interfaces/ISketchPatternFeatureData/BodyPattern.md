---
type: property
interface: ISketchPatternFeatureData
member: BodyPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP4
categories: [features, geometry, sketches]
readonly: false
---

# ISketchPatternFeatureData.BodyPattern

Gets or sets whether to base this sketch pattern feature on bodies or features and faces.

## Signature

```csharp
System.Boolean BodyPattern {get; set;}
```

## Return Value

True for bodies, false for features and faces

## Availability

SOLIDWORKS 2015 SP4, Revision Number 23.4

## See Also

- `ISketchPatternFeatureData.PatternElement`
- `ISketchPatternFeatureData.PatternBodyArray`
- `ISketchPatternFeatureData.PatternFaceArray`
- `ISketchPatternFeatureData.PatternFeatureArray`
- `ISketchPatternFeatureData.IGetPatternBodyArray`
- `ISketchPatternFeatureData.IGetPatternFaceArray`
- `ISketchPatternFeatureData.IGetPatternFeatureArray`
- `ISketchPatternFeatureData.ISetPatternBodyArray`
- `ISketchPatternFeatureData.ISetPatternFaceArray`
- `ISketchPatternFeatureData.ISetPatternFeatureArray`
- `ISketchPatternFeatureData.GeometryPattern`
