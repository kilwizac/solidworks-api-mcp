---
type: method
interface: ISketchPatternFeatureData
member: IGetPatternFaceArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry, sketches]
---

# ISketchPatternFeatureData.IGetPatternFaceArray

Gets the patterned faces for the sketch pattern feature.

## Signature

```csharp
System.Object IGetPatternFaceArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of seed faces
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketchPatternFeatureData.PatternFaceArray`
- `ISketchPatternFeatureData.ISetPatternFaceArray`
- `ISketchPatternFeatureData.GetPatternFaceCount`
- `ISketchPatternFeatureData.BodyPattern`
