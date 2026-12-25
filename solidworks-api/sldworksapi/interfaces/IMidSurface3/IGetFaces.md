---
type: method
interface: IMidSurface3
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IMidSurface3.IGetFaces

Gets the faces in this midsurface feature.

## Signature

```csharp
Face2 IGetFaces(System.Int32 NumFaces)
```

## Parameters

- `NumFaces` (System.Int32): Number of faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMidSurface3::GetFaceCount to get NumFaces.

## Availability

SOLIDWORKS 2009 FCS, Revision 17.0

## See Also

- `IMidSurface3.GetFaces`
- `IMidSurface3.GetFirstFace`
- `IMidSurface3.GetNextFace`
- `IMidSurface3.IGetFirstFace`
- `IMidSurface3.IGetNextFace`
