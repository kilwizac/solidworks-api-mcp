---
type: method
interface: IModeler
member: GetBodyOutline2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents, geometry]
---

# IModeler.GetBodyOutline2

Gets the curves that form the outline of a body.

## Signature

```csharp
System.Int32 GetBodyOutline2(System.Object BodyList, MathVector Direction, System.Double Tolerance, System.Boolean ProjectOnPlane, out System.Object Curves, out System.Object TopolEntities, out System.Object Outline)
```

## Parameters

- `BodyList` (System.Object): Array of bodies
- `Direction` (MathVector): IMathVector direction of view
- `Tolerance` (System.Double): Tolerance (Parasolid default 0.00001)
- `ProjectOnPlane` (System.Boolean): True to project the curves onto a plane, false to not (see Remarks)
- `Curves` (System.Object): Array of 3D trimmed curves that form the outline
- `TopolEntities` (System.Object): Array of topological entities associated with the outline
- `Outline` (System.Object): Array of integers indicating which curves belong to which outline

## Return Value

Number of curves that form the outline

## Remarks

When rendered, the array of curves returned in Curves might not display as a continuous outline of the body.

To close gaps:
1. Call this method with ProjectOnPlane = true.
2. Post-process the array of curves returned in Curves to interpolate the end points of each curve to generate a continuous outline of the body. See the Get Body Outline examples.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Curves that Form Outline of Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Curves_that_Form_Outline_of_Bodies_Example_VB.htm)
- [Get Body Outline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Body_Outline_Example_VB.htm)
- [Get Body Outline (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Body_Outline_Example_VBNET.htm)
- [Get Body Outline (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Body_Outline_Example_CSharp.htm)
