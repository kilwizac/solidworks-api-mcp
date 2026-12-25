---
type: method
interface: IModeler
member: DeleteFacesFromSheetBody
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IModeler.DeleteFacesFromSheetBody

Deletes the unused faces of the sheet body.

## Signature

```csharp
System.Boolean DeleteFacesFromSheetBody(System.Object FaceVar)
```

## Parameters

- `FaceVar` (System.Object): Array of faces to delete from the sheet (surface) body

## Remarks

Use this method to remove the unused faces from the sheet body created by IModeler::CreateBrepBody3 and IModeler::ICreateBrepBody3.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IModeler.IDeleteFacesFromSheetBody`
