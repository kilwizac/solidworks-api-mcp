---
type: method
interface: ISketchManager
member: AddAlongZDimension
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [dimensions, sketches]
---

# ISketchManager.AddAlongZDimension

Projects and displays along the z axis a dimension between selected points in a 3D sketch.

## Signature

```csharp
DisplayDimension AddAlongZDimension(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X coordinate of dimension text placement
- `Y` (System.Double): Y coordinate of dimension text placement
- `Z` (System.Double): Z coordinate of dimension text placement

## Return Value

IDisplayDimension

## Remarks

This method works only for 3D sketches in edit mode, and the display dimension is visible only when the sketch is in edit mode.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Add Along Z Dimension to 3D Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Along_Z_Dimension_To_3D_Sketch_Example_VB.htm)
- [Add Along Z Dimension to 3D Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Along_Z_Dimension_To_3D_Sketch_Example_VBNET.htm)
- [Add Along Z Dimension to 3D Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Along_Z_Dimension_To_3D_Sketch_Example_CSharp.htm)

## See Also

- `ISketchManager.AddAlongXDimension`
- `ISketchManager.AddAlongYDimension`
- `ISketchManager.FullyDefineSketch`
