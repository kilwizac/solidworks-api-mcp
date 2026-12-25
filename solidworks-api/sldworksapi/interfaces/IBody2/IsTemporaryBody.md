---
type: method
interface: IBody2
member: IsTemporaryBody
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IBody2.IsTemporaryBody

Gets whether the body is a temporary body.

## Signature

```csharp
System.Boolean IsTemporaryBody()
```

## Return Value

True the body is a temporary body, false if not

## Remarks

You can select an entity from a temporary body. You can also assign colors to faces on temporary bodies and to entire temporary bodies. See IBody2::Display3 and IFace2::MaterialPropertyValues or IFace2::IMaterialPropertyValues and IBody2::MaterialPropertyValues2 or IBody2::IMaterialPropertyValues2.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## Examples

- [Delete Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Faces_Example_VB.htm)
- [Create Loft Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_CSharp.htm)
- [Create Loft Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VBNET.htm)
- [Create Loft Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VB.htm)
- [Delete Blended Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_CSharp.htm)
- [Delete Blended Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VBNET.htm)
- [Delete Blended Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VB.htm)
