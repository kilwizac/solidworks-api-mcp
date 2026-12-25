---
type: method
interface: IChamferFeatureData2
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.IGetFaces

Gets the faces to which a chamfer is applied.

## Signature

```csharp
Face2 IGetFaces(System.Int32 FaceCount)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces of size FaceCount

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IChamferFeatureData2::GetFaceCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.ISetFaces`
- `IChamferFeatureData2.Faces`
