---
type: method
interface: IModeler
member: IDeleteFacesFromSheetBody
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IModeler.IDeleteFacesFromSheetBody

Deletes the unused faces of the sheet body.

## Signature

```csharp
System.Boolean IDeleteFacesFromSheetBody(System.Int32 Count, ref Face2 FaceVar)
```

## Parameters

- `Count` (System.Int32): Number of faces to delete
- `FaceVar` (Face2): Array of faces to delete from the sheet (surface) body

## Return Value

True if all of the faces are deleted, false if not

## Remarks

Use this method to remove the unused faces from the sheet body created by IModeler::CreateBrepBody3 and IModeler::ICreateBrepBody3.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IModeler.DeleteFacesFromSheetBody`
