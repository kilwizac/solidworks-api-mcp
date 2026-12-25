---
type: method
interface: ISketchManager
member: CreateLinearSketchStepAndRepeat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchManager.CreateLinearSketchStepAndRepeat

Creates a linear sketch pattern.

## Signature

```csharp
System.Boolean CreateLinearSketchStepAndRepeat(System.Int32 NumX, System.Int32 NumY, System.Double SpacingX, System.Double SpacingY, System.Double AngleX, System.Double AngleY, System.String DeleteInstances, System.Boolean XSpacingDim, System.Boolean YSpacingDim, System.Boolean AngleDim, System.Boolean CreateNumOfInstancesDimInXDir, System.Boolean CreateNumOfInstancesDimInYDir)
```

## Parameters

- `NumX` (System.Int32): Total number of instances along the x axis, including the seed
- `NumY` (System.Int32): Total number of instances along the y axis, including the seed
- `SpacingX` (System.Double): Spacing between instances along the x axis
- `SpacingY` (System.Double): Spacing between instances along the y axis
- `AngleX` (System.Double): Angle for direction 1 relative to the x axis
- `AngleY` (System.Double): Angle for direction 2 relative to the y axis
- `DeleteInstances` (System.String): Number of instances to delete, passed as a string in the format: "(a) (b) (c) "
- `XSpacingDim` (System.Boolean): True to display the spacing between instances dimension along the x axis in the graphics area, false to not
- `YSpacingDim` (System.Boolean): True to display the spacing between instances dimension along the y axis in the graphics area, false to not
- `AngleDim` (System.Boolean): True to display the angle dimension between axes in the graphics area, false to not
- `CreateNumOfInstancesDimInXDir` (System.Boolean): True to display the number of instances in the x direction dimension in the graphics area, false to not
- `CreateNumOfInstancesDimInYDir` (System.Boolean): True to display the number of instances in the y direction dimension in the graphics area, false to not

## Return Value

True if the linear sketch pattern is created, false if not

## Remarks

The spacing instances, angle, and number of instances dimensions displayed in the graphics area can be modified by interactive users.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create and Edit Linear Sketch Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Linear_Sketch_Pattern_Example_VBNET.htm)
- [Create and Edit Linear Sketch Patten (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Linear_Sketch_Pattern_Example_VB.htm)
- [Create and Edit Linear Sketch Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Linear_Sketch_Pattern_Example_CSharp.htm)

## See Also

- `ISketchManager.EditLinearSketchStepAndRepeat`
- `ISketchManager.CreateCircularSketchStepAndRepeat`
- `ISketchManager.EditCircularSketchStepAndRepeat`
