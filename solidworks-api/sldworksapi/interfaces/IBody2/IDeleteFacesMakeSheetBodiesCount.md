---
type: method
interface: IBody2
member: IDeleteFacesMakeSheetBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IBody2.IDeleteFacesMakeSheetBodiesCount

Gets the number of sheet bodies to create from the deleted faces.

## Signature

```csharp
System.Int32 IDeleteFacesMakeSheetBodiesCount(System.Int32 FaceCount, ref Face2 FaceList)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces to delete from the body
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

Number of sheet bodies to create from the deleted faces

## Remarks

To create sheet bodies from deleted faces, call IBody2::IDeleteFacesMakeSheetBodies.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12
