---
type: method
interface: IBody2
member: GetTessellation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.GetTessellation

Gets the ITessellation object.

## Signature

```csharp
System.Object GetTessellation(System.Object FaceList)
```

## Parameters

- `FaceList` (System.Object): Array of faces to tessellate; if this is empty, then SOLIDWORKS will tessellate the body

## Return Value

Object for the tessellation

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create and Convert Non-manifold Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_CSharp.htm)
- [Create and Convert Non-manifold Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_VBNET.htm)
- [Create and Convert Non-manifold Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_VB.htm)

## See Also

- `IBody2.IGetTessellation`
