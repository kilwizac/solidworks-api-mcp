---
type: method
interface: ISketchManager
member: CreateSketchSlot
returns: SketchSlot
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketchManager.CreateSketchSlot

Creates a sketch slot.

## Signature

```csharp
SketchSlot CreateSketchSlot(System.Int32 SlotCreationType, System.Int32 SlotLengthType, System.Double Width, System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2, System.Double X3, System.Double Y3, System.Double Z3, System.Int32 CenterArcDirection, System.Boolean AddDimension)
```

## Parameters

- `SlotCreationType` (System.Int32): Type of sketch slot as defined in swSketchSlotCreationType_e
- `SlotLengthType` (System.Int32): Type of length of sketch slot as defined in swSketchSlotLengthType_e
- `Width` (System.Double): Width of sketch slot
- `X1` (System.Double): x coordinate of point 1
- `Y1` (System.Double): y coordinate of point 1
- `Z1` (System.Double): z coordinate of point 2
- `X2` (System.Double): x coordinate of point 2
- `Y2` (System.Double): y coordinate of point 2
- `Z2` (System.Double): z coordinate of point 2
- `X3` (System.Double): x coordinate of point 3
- `Y3` (System.Double): y coordinate of point 3
- `Z3` (System.Double): z coordinate of point 3
- `CenterArcDirection` (System.Int32):

  - -1 = Clockwise (CW)
  - 1 = Counterclockwise (CCW)
- `AddDimension` (System.Boolean): True to automatically add dimensions, false to not

## Return Value

Sketch slot

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert and Resize Sketch Slot (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_CSharp.htm)
- [Insert and Resize Sketch Slot (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_VBNET.htm)
- [Insert and Resize Sketch Slot (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_VB.htm)
