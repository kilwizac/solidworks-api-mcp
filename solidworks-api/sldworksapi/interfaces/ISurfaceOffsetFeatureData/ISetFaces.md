---
type: method
interface: ISurfaceOffsetFeatureData
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfaceOffsetFeatureData.ISetFaces

Obsolete. Superseded by ISurfaceOffsetFeatureData::ISetEntities.

## Signature

```csharp
void ISetFaces(System.Int32 Count, ref Face2 FaceArr)
```

## Parameters

- `Count` (System.Int32): Number of offset faces
- `FaceArr` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceOffsetFeatureData.GetFacesCount`
- `ISurfaceOffsetFeatureData.IGetFaces`
- `ISurfaceOffsetFeatureData.Faces`
