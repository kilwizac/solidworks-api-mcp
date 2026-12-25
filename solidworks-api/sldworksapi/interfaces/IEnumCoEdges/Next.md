---
type: method
interface: IEnumCoEdges
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, geometry]
---

# IEnumCoEdges.Next

Gets the next coedge in the coedges enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out CoEdge Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of coedges for the coedges enumeration
- `Rgelt` (CoEdge): Pointer to an array of coedges of size Celt
- `PceltFetched` (System.Int32): Number of coedges returned from the list; this value can be less than Celt if you asked for more coedges than exist, or it can be NULL if no more coedges exist

## Remarks

For use in in-process DLLs only.

## Examples

- [Enumerate Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Enumerate_Bodies_Example_CPlusPlus_COM.htm)

## See Also

- `ICoEdge.GetNext`
- `ICoEdge.IGetNext`
- `ILoop2.GetFirstCoEdge`
- `ILoop2.IGetFirstCoEdge`
