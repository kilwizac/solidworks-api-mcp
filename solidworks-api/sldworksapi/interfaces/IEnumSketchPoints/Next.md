---
type: method
interface: IEnumSketchPoints
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, sketches]
---

# IEnumSketchPoints.Next

Gets the next sketch point in the sketch points enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out SketchPoint Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of sketch points for the sketch points enumeration
- `Rgelt` (SketchPoint): Pointer to an array of sketch points of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of sketch points returned from the list; this value can be less than celt if you ask for more sketch points than exist, or it can be NULL if no more sketch points exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 99, datecode 1999207
