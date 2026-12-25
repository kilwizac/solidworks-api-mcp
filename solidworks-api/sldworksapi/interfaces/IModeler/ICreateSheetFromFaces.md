---
type: method
interface: IModeler
member: ICreateSheetFromFaces
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IModeler.ICreateSheetFromFaces

Creates a sheet (surface) body from connected faces.

## Signature

```csharp
Body2 ICreateSheetFromFaces(System.Int32 FaceCount, ref Face2 FaceArr)
```

## Parameters

- `FaceCount` (System.Int32): Number of connected faces
- `FaceArr` (Face2): Array of connected faces

## Return Value

Newly created body

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModeler.CreateSheetFromSurface`
- `IModeler.CreateSheetFromFaces`
- `IModeler.ICreateSheetFromSurface2`
- `IFace2.CreateSheetBody`
- `IFace2.CreateSheetBodyByFaceExtension`
- `IFace2.ICreateSheetBody`
- `IFace2.ICreateSheetBodyByFaceExtension`
