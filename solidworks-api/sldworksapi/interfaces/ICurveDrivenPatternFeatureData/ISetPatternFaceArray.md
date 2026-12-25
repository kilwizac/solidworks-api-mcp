---
type: method
interface: ICurveDrivenPatternFeatureData
member: ISetPatternFaceArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# ICurveDrivenPatternFeatureData.ISetPatternFaceArray

Sets a list of pattern faces for this curve-driven pattern feature.

## Signature

```csharp
void ISetPatternFaceArray(System.Int32 FaceCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FaceCount` (System.Int32): Number of pattern faces
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of pattern faces of size FaceCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetPatternFaceCount`
- `ICurveDrivenPatternFeatureData.IGetPatternFaceArray`
- `ICurveDrivenPatternFeatureData.PatternFaceArray`
- `ICurveDrivenPatternFeatureData.BodyPattern`
