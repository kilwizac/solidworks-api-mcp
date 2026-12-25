---
type: method
interface: IBody2
member: DeleteFacesMakeSheetBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IBody2.DeleteFacesMakeSheetBodies

Creates sheet bodies from deleted faces.

## Signature

```csharp
System.Object DeleteFacesMakeSheetBodies(System.Object FaceList)
```

## Parameters

- `FaceList` (System.Object): Array of faces to delete

## Return Value

Array of sheet bodies created from the deleted faces

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IBody2.IDeleteFacesMakeSheetBodies`
- `IFace2.CreateSheetBody`
- `IFace2.CreateSheetBodyByFaceExtension`
- `IModeler.CreateSheetFromFaces`
- `IModeler.CreateSheetFromSurface`
