---
type: method
interface: IEnumEdges
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, geometry]
---

# IEnumEdges.Next

Gets the next edge in the edges enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out Edge Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number edges for the edges enumeration
- `Rgelt` (Edge): Pointer to an array of edges of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of edges returned from the list; this value can be less than Celt if you ask for more edges than exist, or it can be NULL if no more edges exist.

## Remarks

For use in in-process DLLs only.
