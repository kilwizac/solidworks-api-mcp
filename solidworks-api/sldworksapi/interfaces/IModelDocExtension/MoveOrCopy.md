---
type: method
interface: IModelDocExtension
member: MoveOrCopy
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.MoveOrCopy

Moves and optionally copies the selected sketch entities or annotations.

## Signature

```csharp
void MoveOrCopy(System.Boolean Copy, System.Int32 NumCopies, System.Boolean KeepRelations, System.Double BaseX, System.Double BaseY, System.Double BaseZ, System.Double DestX, System.Double DestY, System.Double DestZ)
```

## Parameters

- `Copy` (System.Boolean): True to copy the sketch entities or annotations, false to not
- `NumCopies` (System.Int32): Number of copies
- `KeepRelations` (System.Boolean): True to keep sketch relations, false to not
- `BaseX` (System.Double): X coordinate of the base point from which to move the sketch entities or annotations
- `BaseY` (System.Double): Y coordinate of the base point from which to move the sketch entities or annotations
- `BaseZ` (System.Double): Z coordinate of the base point from which to move the sketch entities or annotations
- `DestX` (System.Double): X coordinate of the destination point to which to move the sketch entities or annotations
- `DestY` (System.Double): Y coordinate of the destination point to which to move the sketch entities or annotations
- `DestZ` (System.Double): Z coordinate of the destination point to which to move the sketch entities or annotations

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Move Copy Sketch Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Copy_Sketch_Entities_Example_CSharp.htm)
- [Move Copy Sketch Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Copy_Sketch_Entities_Example_VBNET.htm)
- [Move Copy Sketch Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Copy_Sketch_Entities_Example_VB.htm)

## See Also

- `IModelDocExtension.RotateOrCopy`
- `IModelDocExtension.ScaleOrCopy`
