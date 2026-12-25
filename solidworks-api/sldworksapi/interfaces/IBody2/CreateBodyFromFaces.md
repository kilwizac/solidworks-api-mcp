---
type: method
interface: IBody2
member: CreateBodyFromFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreateBodyFromFaces

Creates a temporary body from the faces.

## Signature

```csharp
System.Object CreateBodyFromFaces(System.Int32 NumOfFaces, System.Object FaceList)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to use to create the body
- `FaceList` (System.Object): Array containing the faces to use to create the body

## Return Value

Object for the body

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Body from Selected Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Body_From_Selected_Faces_Example_CSharp.htm)
- [Create Body from Selected Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Body_From_Selected_Faces_Example_VBNET.htm)
- [Create Body from Selected Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Body_From_Selected_Faces_Example_VB.htm)

## See Also

- `IBody2.ICreateBodyFromFaces`
