---
type: method
interface: ISketch
member: GetSketchSlotCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.GetSketchSlotCount

Gets the number of sketch slots in this sketch.

## Signature

```csharp
System.Int32 GetSketchSlotCount()
```

## Return Value

Number of sketch slots in this sketch

## Remarks

Call this method before calling ISketch::IGetSketchSlots to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Sketch Slot Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Slot_Data_Example_vb.htm)

## See Also

- `ISketch.GetSketchSlots`
