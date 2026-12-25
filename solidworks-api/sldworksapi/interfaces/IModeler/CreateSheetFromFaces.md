---
type: method
interface: IModeler
member: CreateSheetFromFaces
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IModeler.CreateSheetFromFaces

Creates a sheet (surface) body from connected faces.

## Signature

```csharp
Body2 CreateSheetFromFaces(System.Object FaceArr)
```

## Parameters

- `FaceArr` (System.Object): Array of connected faces

## Return Value

Newly created body

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Sheet Body From Faces and Feature From Sheet Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sheet_Body_From_Faces_and_Feature_from_Sheet_Body_Example_VB.htm)

## See Also

- `IModeler.CreateSheetFromSurface`
- `IModeler.ICreateSheetFromFaces`
- `IModeler.ICreateSheetFromSurface2`
- `IFace2.CreateSheetBody`
- `IFace2.CreateSheetBodyByFaceExtension`
- `IFace2.ICreateSheetBody`
- `IFace2.ICreateSheetBodyByFaceExtension`
