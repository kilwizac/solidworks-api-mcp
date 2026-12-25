---
type: method
interface: IDomeFeatureData2
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IDomeFeatureData2.ISetFaces

Sets the planar or non-planar faces of this dome feature.

## Signature

```csharp
void ISetFaces(System.Int32 FaceCount, ref Face2 FaceList)
```

## Parameters

- `FaceCount` (System.Int32): Number of planar or non-planar faces
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of planar and non-planar faces of this dome feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

This method does not affect geometry until you call IFeature::IModifyDefintion2.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IDomeFeatureData2.GetFaceCount`
- `IDomeFeatureData2.IGetFaces`
- `IDomeFeatureData2.Faces`
