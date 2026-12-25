---
type: method
interface: IFace2
member: IGetDecalProperties
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IFace2.IGetDecalProperties

Gets the properties of the specified decal on this face.

## Signature

```csharp
void IGetDecalProperties(Decal PDecal, ref FaceDecalProperties pFaceDecalProperties)
```

## Parameters

- `PDecal` (Decal): Decal whose properties to get
- `pFaceDecalProperties` (FaceDecalProperties):

  - in-process, unmanaged C++: Pointer to an array of decal properties

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IFace2.GetAllDecalProperties`
- `IFace2.GetDecalsCount`
- `IFace2.IGetAllDecalProperties`
