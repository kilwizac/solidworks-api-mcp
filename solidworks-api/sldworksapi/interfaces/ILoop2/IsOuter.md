---
type: method
interface: ILoop2
member: IsOuter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ILoop2.IsOuter

Indicates whether the loop is the outermost loop on the face.

## Signature

```csharp
System.Boolean IsOuter()
```

## Return Value

True if the loop is the outermost loop, false if not

## Remarks

Some situations exist where no clear outer loop is defined. For example, the cylindrical face of an extruded circle has two loops that could be considered outer loops.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Determine Type of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_Type_of_Face_Example_VB.htm)
- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Get Loops (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Loops_Example_VB.htm)
- [Fill Holes in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_CSharp.htm)
- [Fill Holes in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VBNET.htm)
- [Fill Holes in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VB.htm)
- [Select Edges of All Holes on Face (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_CSharp.htm)
- [Select Edges of All Holes on Face (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VBNET.htm)
- [Select Edges of All Holes on Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VB.htm)
