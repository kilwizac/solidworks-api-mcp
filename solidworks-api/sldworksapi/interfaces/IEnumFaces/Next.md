---
type: method
interface: IEnumFaces
member: Next
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [geometry]
---

# IEnumFaces.Next

Obsolete. Superseded by IEnumFaces2::Next.

## Signature

```csharp
void Next(System.Int32 Celt, out Face Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32)
- `Rgelt` (Face)
- `PceltFetched` (System.Int32)
