---
type: method
interface: IFace2
member: IGetAllDecalProperties
returns: FaceDecalProperties
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IFace2.IGetAllDecalProperties

Gets the decal properties applied to this face.

## Signature

```csharp
FaceDecalProperties IGetAllDecalProperties(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of decals applied to this face

## Return Value

- in-process, unmanaged C++: Pointer to an array of decal properties applied to this face

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IFace2::GetDecalsCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IFace2.GetAllDecalProperties`
- `IFace2.IGetDecalProperties`
