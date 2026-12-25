---
type: method
interface: IFace2
member: GetArea
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetArea

Gets the area of this face.

## Signature

```csharp
System.Double GetArea()
```

## Return Value

Face area in square meters (see Remarks)

## Remarks

This method calculates and returns an approximate value. If your application requires a more accurate value for a face area, then use tessellation. See IBody2::GetTessellation and ITessellation for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Sweep Planar Loop Along Vector (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sweep_Planar_Loop_Along_Vector_Example_VB.htm)
- [Get Areas of MidSurface Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_CSharp.htm)
- [Get Areas of MidSurface Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_FAces_Example_VBNET.htm)
- [Get Areas of MidSurface Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_VB.htm)
