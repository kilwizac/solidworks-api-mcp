---
type: method
interface: IEnumDrSections
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core]
---

# IEnumDrSections.Next

Gets the next section view in the section views enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out DrSection Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of section views for the section views enumeration
- `Rgelt` (DrSection): Pointer to an array of section views of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of drawing sections returned from the list; this value can be less than Celt if you ask for more drawing sections than exist, or it can be NULL if no more drawing sections exist

## Remarks

For use in in-process DLLs only.
