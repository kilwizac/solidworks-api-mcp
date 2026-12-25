---
type: method
interface: ISketchManager
member: CreateFillet
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateFillet

Creates a sketch fillet using the selected sketch entities.

## Signature

```csharp
SketchSegment CreateFillet(System.Double Radius, System.Int32 ConstrainedCorners)
```

## Parameters

- `Radius` (System.Double): Radius of the fillet in meters
- `ConstrainedCorners` (System.Int32): Action to take as defined in swConstrainedCornerAction_e (see Remarks)

## Return Value

Sketch segment for the fillet

## Remarks

The ConstrainedCorners parameter indicates what action to take if the corner to fillet is constrained or dimensioned. If the corner is not constrained or dimensioned, then this parameter is ignored.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Edit Radial Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_CSharp.htm)
- [Edit Radial Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_VBNET.htm)
- [Edit Radial Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_VB.htm)
