---
type: method
interface: IView
member: GetOutline
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.GetOutline

Gets the bounding box for a view (sheet or drawing) in meters on the drawing page.

## Signature

```csharp
System.Object GetOutline()
```

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is an array of 4 doubles with the following format:
- 0, X min
- 1, Y min
- 2, X max
- 3, Y max

## Examples

- [Reposition Drawing Views to Avoid Overlap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reposition_Drawing_Views_to_Avoid_Overlap_Example_VB.htm)
- [Select Entity in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Entity_in_Drawing_View_Example_VB.htm)
- [Get View Bounding Box and Position (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_CSharp.htm)
- [Get View Bounding Box and Position (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_VBNET.htm)
- [Get View Bounding Box and Position (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_VB.htm)

## See Also

- `IView.IGetOutline`
