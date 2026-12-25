---
type: method
interface: ISketchManager
member: EditCircularSketchStepAndRepeat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchManager.EditCircularSketchStepAndRepeat

Edits a circular sketch pattern.

## Signature

```csharp
System.Boolean EditCircularSketchStepAndRepeat(System.Double ArcRadius, System.Double ArcAngle, System.Int32 PatternNum, System.Double PatternSpacing, System.Boolean PatternRotate, System.String DeleteInstances, System.Boolean RadiusDim, System.Boolean AngleDim, System.Boolean CreateNumOfInstancesDim, System.String Seeds)
```

## Parameters

- `ArcRadius` (System.Double): Radius of the circular sketch pattern
- `ArcAngle` (System.Double): Angle relative to the sketch entities being patterned
- `PatternNum` (System.Int32): Total number of instances, including the seed geometry
- `PatternSpacing` (System.Double): Spacing between pattern instances
- `PatternRotate` (System.Boolean): True to rotate the pattern, false to not
- `DeleteInstances` (System.String): Number of instances to delete, passed as a string formatted as: "(a) (b) (c) "
- `RadiusDim` (System.Boolean): True to display the radius dimension in the graphics area, false to not
- `AngleDim` (System.Boolean): True to display the angle dimension in the graphics area, false to not
- `CreateNumOfInstancesDim` (System.Boolean): True to display the number of instances dimension in the graphics area, false to not
- `Seeds` (System.String): Array of the names of the entities, separated by the underscore character (_), that comprise the seed pattern (e.g., "Line1_Line2_Line3_Line4" for a rectangular-shaped seed pattern)

## Return Value

True if the circular sketch pattern is successfully edited, false if not

## Remarks

The radius, angle, and number of instances dimensions displayed in the graphics area can be modified by interactive users.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create and Edit Circular Sketch Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VBNET.htm)
- [Create and Edit Circular Sketch Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VB.htm)
- [Create and Edit Circular Sketch Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_CSharp.htm)

## See Also

- `ISketchManager.CreateCircularSketchStepAndRepeat`
- `ISketchManager.CreateLinearSketchStepAndRepeat`
- `ISketchManager.EditLinearSketchStepAndRepeat`
