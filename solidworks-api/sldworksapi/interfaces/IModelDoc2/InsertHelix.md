---
type: method
interface: IModelDoc2
member: InsertHelix
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertHelix

Creates a constant-pitch helix or spiral.

## Signature

```csharp
void InsertHelix(System.Boolean Reversed, System.Boolean Clockwised, System.Boolean Tapered, System.Boolean Outward, System.Int32 Helixdef, System.Double Height, System.Double Pitch, System.Double Revolution, System.Double TaperAngle, System.Double Startangle)
```

## Parameters

- `Reversed` (System.Boolean): True creates a constant-pitch helix or spiral in the opposite direction of the circle used to define the diameter, false creates a constant-pitch helix or spiral in the direction of the circle's normal vector; the normal vector of a circle, for example, would be off the screen if the circle were drawn in a counter-clockwise direction
- `Clockwised` (System.Boolean): True for clockwise, false for counter-clockwise
- `Tapered` (System.Boolean): True to taper the constant-pitch helix, false for no taper
- `Outward` (System.Boolean): True to taper the constant-pitch helix outward, false for inward
- `Helixdef` (System.Int32): Constant-pitch helix or spiral definition as defined by swHelixDefinedBy_e
- `Height` (System.Double): Height of constant-pitch helix in meters
- `Pitch` (System.Double): Constant-pitch helix or spiral pitch
- `Revolution` (System.Double): Number of revolutions
- `TaperAngle` (System.Double): Taper angle of constant-pitch helix
- `Startangle` (System.Double): Start angle rotation from base axis in radians

## Remarks

When creating a a spiral, you must specify the pitch and number of revolutions.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Spiral (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Spiral_Example_CSharp.htm)
- [Create Spiral (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Spiral_Example_VBNET.htm)
- [Create Spiral (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Spiral_Example_VB.htm)

## See Also

- `IHelixFeatureData`
- `IFeatureManager.InsertVariablePitchHelix`
