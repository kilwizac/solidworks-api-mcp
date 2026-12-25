---
type: method
interface: IEnumSketchSegments
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, sketches]
---

# IEnumSketchSegments.Next

Gets the next sketch segment in the sketch segments enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out SketchSegment Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of sketch segments for the sketch segments enumeration
- `Rgelt` (SketchSegment): Pointer to an array of sketch segments of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of sketch segments returned from the list; this value can be less than celt if you ask for more sketch segments than exist, or it can be NULL if no more sketch segments exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Select All Sketch Segments (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Sketch_Segments_Example_CPlusPlus_COM.htm)
