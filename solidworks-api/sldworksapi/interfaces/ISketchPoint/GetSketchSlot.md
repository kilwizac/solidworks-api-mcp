---
type: method
interface: ISketchPoint
member: GetSketchSlot
returns: SketchSlot
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [sketches]
---

# ISketchPoint.GetSketchSlot

Gets sketch slot with which this sketch point is associated.

## Signature

```csharp
SketchSlot GetSketchSlot()
```

## Return Value

Sketch slot if the sketch point is associated with a sketch slot, or null if the sketch point is not associated with a sketch slot

## Remarks

Sketch slot information is independent of the sketch point type.

A sketch slot is returned if it is associated with the sketch point regardless if the sketch point is an internal point or a user point.

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get Sketch Slot Using Sketch Point and Segment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Slot_Using_Sketch_Point_and_Segment_Example_CSharp.htm)
- [Get Sketch Slot Using Sketch Point and Segment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Slot_Using_Sketch_Point_and_Segment_Example_VBNET.htm)
- [Get Sketch Slot Using Sketch Point and Segment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Slot_Using_Sketch_Point_and_Segment_Example_VB.htm)
