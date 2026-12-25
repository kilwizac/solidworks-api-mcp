---
type: method
interface: IBody2
member: IDeleteFacesMakeSheetBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IBody2.IDeleteFacesMakeSheetBodies

Creates sheet bodies from deleted faces.

## Signature

```csharp
Body2 IDeleteFacesMakeSheetBodies(System.Int32 FaceCount, ref Face2 FaceList, System.Int32 SheetCount)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces to delete
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `SheetCount` (System.Int32): Number of sheets bodies to create

## Return Value

- in-process, unmanaged C++: Pointer to an array of sheet bodies created from the deleted faces
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBody2:IDeleteFacesMakeSheetBodiesCount to get the number of sheet bodies to create from the deleted faces.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IBody2.DeleteFacesMakeSheetBodies`
- `IFace2.ICreateSheetBody`
- `IFace2.ICreateSheetBodyByFaceExtension`
- `IModeler.ICreateSheetFromFaces`
- `IModeler.ICreateSheetFromSurface2`
