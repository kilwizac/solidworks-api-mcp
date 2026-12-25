---
type: method
interface: IEnumDisplayDimensions
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, dimensions]
---

# IEnumDisplayDimensions.Next

Gets the next display dimension in the display dimensions enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out DisplayDimension Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of display dimensions for the display dimension enumeration
- `Rgelt` (DisplayDimension): Pointer to an array of display dimensions in of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of display dimensions from the list; this value can be less than Celt if you ask for more display dimensions than exist, or it can be NULL if no more display dimensions exist

## Remarks

For use in in-process DLLs only.
