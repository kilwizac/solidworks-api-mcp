---
type: method
interface: IDomeFeatureData2
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IDomeFeatureData2.IGetFaces

Gets the planar or non-planar faces of this dome feature.

## Signature

```csharp
Face2 IGetFaces(System.Int32 FaceCount)
```

## Parameters

- `FaceCount` (System.Int32): Number of planar or non-planar faces of this dome feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of planar or non-planar faces of this dome feature
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IDomeFeatureData2::GetFaceCount before using this method to determine the size of the output array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IDomeFeatureData2.ISetFaces`
- `IDomeFeatureData2.Faces`
