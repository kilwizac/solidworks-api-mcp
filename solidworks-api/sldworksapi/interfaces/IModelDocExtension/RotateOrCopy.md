---
type: method
interface: IModelDocExtension
member: RotateOrCopy
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.RotateOrCopy

Rotates and optionally copies the selected sketch entities or annotations.

## Signature

```csharp
void RotateOrCopy(System.Boolean Copy, System.Int32 NumCopies, System.Boolean KeepRelations, System.Double BaseX, System.Double BaseY, System.Double BaseZ, System.Double DestX, System.Double DestY, System.Double DestZ, System.Double Angle)
```

## Parameters

- `Copy` (System.Boolean): True to copy sketch entities or annotations, false to not
- `NumCopies` (System.Int32): Number of copies
- `KeepRelations` (System.Boolean): True to keep sketch relations, false to not
- `BaseX` (System.Double): X coordinate of the base point from which to rotate the sketch entities or annotations
- `BaseY` (System.Double): Y coordinate of the base point from which to rotate the sketch entities or annotations
- `BaseZ` (System.Double): Z coordinate of the base point from which to rotate the sketch entities or annotations
- `DestX` (System.Double): X vector component of the axis of rotation parallel to the base point
- `DestY` (System.Double): Y vector component of the axis of rotation parallel to the base point
- `DestZ` (System.Double): Z vector component of the axis of rotation parallel to the base point
- `Angle` (System.Double): Angle at which to rotate or move the sketch entities or annotations

## Remarks

Typically a user will specify 0, 0, 1 for the x, y, z destination point coordinates and 0 for the baseZ argument. The baseX and baseY arguments should specify the center of rotation for the sketch entity.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Rotate, Scale, and Copy Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_CSharp.htm)
- [Rotate, Scale, and Copy Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VBNET.htm)
- [Rotate, Scale, and Copy Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VB.htm)

## See Also

- `IModelDocExtension.MoveOrCopy`
- `IModelDocExtension.ScaleOrCopy`
