---
type: method
interface: IMathPoint
member: MultiplyTransform
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.MultiplyTransform

Multiplies a math point with a math transform; the point is rotated, scaled, and then translated.

## Signature

```csharp
System.Object MultiplyTransform(System.Object TransformObjIn)
```

## Parameters

- `TransformObjIn` (System.Object): Math transform by which to multiply this math point

## Return Value

Newly created translated math point or null if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)
- [Evaluate Curves Defined in Sketch Space (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Evaluate_Curves_Defined_in_Sketch_Space_Example_VB.htm)
- [Get Names of Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VB.htm)
- [Transform Coordinates from Sketch to Model Space (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Coordinates_from_Sketch_to_Model_Space_Example_VB.htm)
- [Transform Sketch to Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Sketch_to_Model_Example_VB.htm)
- [Zoom to Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Zoom_to_Region_Example_VB.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_CSharp.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VBNET.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VB.htm)

## See Also

- `IMathPoint.IMultiplyTransform`
