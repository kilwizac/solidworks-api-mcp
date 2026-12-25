---
type: method
interface: IEnumComponents
member: Next
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IEnumComponents.Next

Obsolete. Superseded by IEnumComponents2::Next.

## Signature

```csharp
void Next(System.Int32 Celt, out Component Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32)
- `Rgelt` (Component)
- `PceltFetched` (System.Int32)
