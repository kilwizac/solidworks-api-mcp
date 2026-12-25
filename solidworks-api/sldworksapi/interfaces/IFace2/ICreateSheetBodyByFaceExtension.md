---
type: method
interface: IFace2
member: ICreateSheetBodyByFaceExtension
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.ICreateSheetBodyByFaceExtension

Creates a sheet body by extending the face.

## Signature

```csharp
Body2 ICreateSheetBodyByFaceExtension(ref System.Double BoxLowIn, ref System.Double BoxHighIn)
```

## Parameters

- `BoxLowIn` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `BoxHighIn` (System.Double): Pointer to an array of 3 doubles (x,y,z)

## Return Value

Pointer to the newly created sheet body

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.DeleteFacesMakeSheetBodies`
- `IBody2.IDeleteFacesMakeSheetBodies`
- `IBody2.IDeleteFacesMakeSheetBodiesCount`
- `IFace2.CreateSheetBody`
- `IFace2.CreateSheetBodyByFaceExtension`
- `IFace2.ICreateSheetBody`
- `IModeler.CreateBodiesFromSheets2`
- `IModeler.ICreateBodiesFromSheets2`
