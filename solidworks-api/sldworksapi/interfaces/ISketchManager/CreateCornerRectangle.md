---
type: method
interface: ISketchManager
member: CreateCornerRectangle
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateCornerRectangle

Creates a corner rectangle.

## Signature

```csharp
System.Object CreateCornerRectangle(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): Upper-left X coordinate for point 1
- `Y1` (System.Double): Upper-left Y coordinate for point 1
- `Z1` (System.Double): Upper-left Z coordinate for point 1
- `X2` (System.Double): Lower-right X coordinate for point 2
- `Y2` (System.Double): Lower-right Y coordinate for point 2
- `Z2` (System.Double): Lower-right Z coordinate for point 2

## Return Value

Array of sketch segments that represent the edges created for this corner rectangle

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create and Edit Circular Sketch Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VBNET.htm)
- [Create and Edit Circular Sketch Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VB.htm)
- [Create and Edit Circular Sketch Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_CSharp.htm)

## See Also

- `ISketchManager.Create3PointCenterRectangle`
- `ISketchManager.Create3PointCornerRectangle`
