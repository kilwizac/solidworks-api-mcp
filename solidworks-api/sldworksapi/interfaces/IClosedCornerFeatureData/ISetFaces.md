---
type: method
interface: IClosedCornerFeatureData
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
---

# IClosedCornerFeatureData.ISetFaces

Sets the faces for this closed corner feature.

## Signature

```csharp
void ISetFaces(System.Int32 FaceCount, ref System.Object FaceArray)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces used to describe the closed corner
- `FaceArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of faces used to describe the closed corner of size FaceCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IClosedCornerFeatureData.IGetFaces`
- `IClosedCornerFeatureData.IGetFacesCount`
- `IClosedCornerFeatureData.Faces`
