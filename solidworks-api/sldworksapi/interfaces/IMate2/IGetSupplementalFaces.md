---
type: method
interface: IMate2
member: IGetSupplementalFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, geometry]
---

# IMate2.IGetSupplementalFaces

Gets the faces in this mate.

## Signature

```csharp
Face2 IGetSupplementalFaces(System.Int32 WhichOne, System.Int32 FaceCount)
```

## Parameters

- `WhichOne` (System.Int32): Number of components in this mate
- `FaceCount` (System.Int32): Number of faces in this mate

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces in this mate

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMate2.GetSupplementalFaces`
- `IMate2.HasLoadBearingFaces`
- `IMate2.IsLoadBearingFacesBonded`
