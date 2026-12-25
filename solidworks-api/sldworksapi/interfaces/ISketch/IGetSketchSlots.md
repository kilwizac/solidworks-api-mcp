---
type: method
interface: ISketch
member: IGetSketchSlots
returns: SketchSlot
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.IGetSketchSlots

Gets the sketch slots in this sketch.

## Signature

```csharp
SketchSlot IGetSketchSlots(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch slots in this sketch

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch slots

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling htis method, call ISketch::GetSketchSlotCount to get Count.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISketch.GetSketchSlots`
