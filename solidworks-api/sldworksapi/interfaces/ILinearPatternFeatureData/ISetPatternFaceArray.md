---
type: method
interface: ILinearPatternFeatureData
member: ISetPatternFaceArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# ILinearPatternFeatureData.ISetPatternFaceArray

Sets the list of patterned faces for this linear pattern feature.

## Signature

```csharp
void ISetPatternFaceArray(System.Int32 FaceCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of faces of size FaceCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILinearPatternFeatureData.GetPatternFaceCount`
- `ILinearPatternFeatureData.IGetPatternFaceArray`
- `ILinearPatternFeatureData.PatternFaceArray`
- `ILinearPatternFeatureData.BodyPattern`
