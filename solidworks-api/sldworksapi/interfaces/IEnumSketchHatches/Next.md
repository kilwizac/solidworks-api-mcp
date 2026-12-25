---
type: method
interface: IEnumSketchHatches
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, sketches]
---

# IEnumSketchHatches.Next

Gets the next sketch hatch in the sketch hatch enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out SketchHatch Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of sketch hatches for this sketch hatch enumeration
- `Rgelt` (SketchHatch): Pointer to an array of sketch hatches of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of sketch hatches returned from the list; this value can be less than celt if you ask for more SketchHatch objects than exist, or it can be NULL if no more SketchHatch objects exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0
