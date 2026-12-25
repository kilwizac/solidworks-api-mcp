---
type: method
interface: IEnumLoops2
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core]
---

# IEnumLoops2.Next

Gets the next loop in the loops enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out Loop2 Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of loops for the loops enumeration
- `Rgelt` (Loop2): Pointer to an array of loops of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of loops returned from the list; this value can be less than celt if you ask for more loops than exist, or it can be NULL if no more loops exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
