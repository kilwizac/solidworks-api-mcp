---
type: method
interface: ISketchManager
member: RotateOrCopy3DAboutVector
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchManager.RotateOrCopy3DAboutVector

Rotates, and optionally copies, the selected 3D sketch entities about the specified vector.

## Signature

```csharp
System.Boolean RotateOrCopy3DAboutVector(System.Boolean Copy, System.Int32 NumCopies, System.Boolean KeepRelations, System.Double BaseX, System.Double BaseY, System.Double BaseZ, System.Double VectorXCoord, System.Double VectorYCoord, System.Double VectorZCoord, System.Double AngleAboutVector)
```

## Parameters

- `Copy` (System.Boolean): True to copy the 3D sketch entities, false to not
- `NumCopies` (System.Int32): Number of copies
- `KeepRelations` (System.Boolean): True to keep sketch relations, false to not
- `BaseX` (System.Double): X coordinate of the base point from which to rotate the 3D sketch entities
- `BaseY` (System.Double): Y coordinate of the base point from which to rotate the 3D sketch entities
- `BaseZ` (System.Double): Z coordinate of the base point from which to rotate the 3D sketch entities
- `VectorXCoord` (System.Double): X vector component of the axis of rotation, parallel to the base point
- `VectorYCoord` (System.Double): Y vector component of the axis of rotation, parallel to the base point
- `VectorZCoord` (System.Double): Z vector component of the axis of rotation, parallel to the base point
- `AngleAboutVector` (System.Double): Angle at which to rotate the sketch entities

## Return Value

True if the 3D sketch entities rotated and are optionally copied about the specified vector, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Rotate and Copy 3D Sketch About Vector (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Vector_Example_VBNET.htm)
- [Rotate and Copy 3D Sketch About Vector (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Vector_Example_VB.htm)
- [Rotate and Copy 3D Sketch About Vector (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Vector_Example_CSharp.htm)

## See Also

- `IModelDocExtension.RotateOrCopy`
- `ISketchManager.RotateOrCopy3DAboutXYZ`
