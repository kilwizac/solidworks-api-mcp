---
type: method
interface: IModelDocExtension
member: ScaleOrCopy
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.ScaleOrCopy

Scales and optionally copies the selected sketch items or annotations.

## Signature

```csharp
void ScaleOrCopy(System.Boolean Copy, System.Int32 NumCopies, System.Double BaseX, System.Double BaseY, System.Double BaseZ, System.Double Scale)
```

## Parameters

- `Copy` (System.Boolean): True to copy the sketch items or annotations, false to not
- `NumCopies` (System.Int32): Number of copies
- `BaseX` (System.Double): X coordinate of the base point
- `BaseY` (System.Double): Y coordinate of the base point
- `BaseZ` (System.Double): Z coordinate of the base point
- `Scale` (System.Double): Factor by which to scale the sketch entities or annotations

## Remarks

Before calling this method, use IModelDocExtension::SelectByID2 to select the entities to scale or copy.

Using this method may break existing sketch relations, including relations that are automatically created when offsetting or converting entities. Use the ISketchRelationManager methods before and after using this method to determine whether all sketch relations remain intact.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Rotate, Scale, and Copy Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_CSharp.htm)
- [Rotate, Scale, and Copy Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VBNET.htm)
- [Rotate, Scale, and Copy Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VB.htm)

## See Also

- `IModelDocExtension.MoveOrCopy`
- `IModelDocExtension.RotateOrCopy`
