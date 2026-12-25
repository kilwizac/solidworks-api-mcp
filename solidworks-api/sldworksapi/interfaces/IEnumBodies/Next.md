---
type: method
interface: IEnumBodies
member: Next
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IEnumBodies.Next

Obsolete. Superseded by IEnumBodies2::Next.

## Signature

```csharp
void Next(System.Int32 Celt, out Body Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32)
- `Rgelt` (Body)
- `PceltFetched` (System.Int32)
