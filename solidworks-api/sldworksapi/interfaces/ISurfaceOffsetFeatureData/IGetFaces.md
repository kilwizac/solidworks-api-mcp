---
type: method
interface: ISurfaceOffsetFeatureData
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfaceOffsetFeatureData.IGetFaces

Obsolete. Superseded by ISurfaceOffsetFeatureData::IGetEntities.

## Signature

```csharp
Face2 IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of offset faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceOffsetFeatureData::GetFacesCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceOffsetFeatureData.ISetFaces`
- `ISurfaceOffsetFeatureData.Faces`
