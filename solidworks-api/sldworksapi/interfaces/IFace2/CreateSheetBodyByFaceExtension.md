---
type: method
interface: IFace2
member: CreateSheetBodyByFaceExtension
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.CreateSheetBodyByFaceExtension

Creates a sheet body by extending the face.

## Signature

```csharp
System.Object CreateSheetBodyByFaceExtension(System.Object BoxLowIn, System.Object BoxHighIn)
```

## Parameters

- `BoxLowIn` (System.Object): Array of 3 doubles (x,y,z)
- `BoxHighIn` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

Newly created sheet body

## Remarks

A sheet body is a surface body.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.ICreateSheetBodyByFaceExtension`
- `IFace2.ICreateSheetBody`
- `IFace2.CreateSheetBody`
- `IBody2.DeleteFacesMakeSheetBodies`
- `IBody2.IDeleteFacesMakeSheetBodies`
- `IModeler.CreateSheetFromFaces`
- `IModeler.ICreateSheetFromFaces`
- `IBody2.IDeleteFacesMakeSheetBodiesCount`
