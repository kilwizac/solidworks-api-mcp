---
type: method
interface: ISketchManager
member: RotateOrCopy3DAboutXYZ
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchManager.RotateOrCopy3DAboutXYZ

Rotates, and optionally copies, the selected 3D sketch entities about the specified x, y, and z coordinates.

## Signature

```csharp
System.Boolean RotateOrCopy3DAboutXYZ(System.Boolean Copy, System.Int32 NumCopies, System.Boolean KeepRelations, System.Double BaseX, System.Double BaseY, System.Double BaseZ, System.Double AngleAboutXDir, System.Double AngleAboutYDir, System.Double AngleAboutZDir)
```

## Parameters

- `Copy` (System.Boolean): True to copy 3D sketch entities, false to not
- `NumCopies` (System.Int32): Number of copies
- `KeepRelations` (System.Boolean): True to keep sketch relations, false to not
- `BaseX` (System.Double): X coordinate from the base point from which to rotate the 3D sketch entities
- `BaseY` (System.Double): Y coordinate from the base point from which to rotate the 3D sketch entities
- `BaseZ` (System.Double): Z coordinate from the base point from which to rotate the 3D sketch entities
- `AngleAboutXDir` (System.Double): Angle to rotate the 3D sketch entities in the x direction
- `AngleAboutYDir` (System.Double): Angle to rotate 3D sketch entities in the y direction
- `AngleAboutZDir` (System.Double): Angle to rotate 3D sketch entities in the z direction

## Return Value

True if the 3D sketch entities are rotated, and optionally copied, in the specified x, y, and z directions, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Rotate and Copy 3D Sketch About Coordinates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_CSharp.htm)
- [Rotate and Copy 3D Sketch about Coordinates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VBNET.htm)
- [Rotate and Copy 3D Sketch About Coordinates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VB.htm)

## See Also

- `ISketchManager.RotateOrCopy3DAboutVector`
- `IModelDocExtension.RotateOrCopy`
