---
type: method
interface: IEnumLoops
member: Next
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IEnumLoops.Next

Obsolete. Superseded by IEnumLoops2::Next.

## Signature

```csharp
void Next(System.Int32 Celt, out Loop Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32)
- `Rgelt` (Loop)
- `PceltFetched` (System.Int32)
