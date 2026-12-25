---
type: method
interface: IEnumDocuments
member: Next
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IEnumDocuments.Next

Obsolete. Superseded by IEnumDocuments2::Next.

## Signature

```csharp
void Next(System.Int32 Celt, out ModelDoc Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32)
- `Rgelt` (ModelDoc)
- `PceltFetched` (System.Int32)
