---
type: method
interface: IEnumBodies2
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core]
---

# IEnumBodies2.Next

Gets the next body in the bodies enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out Body2 Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of bodies for the bodies enumeration
- `Rgelt` (Body2): Pointer to an array of bodies of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of bodies returned from the list; this value can be less than Celt if you request more bodies than exist, or it can be NULL if no more bodies exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Enumerate Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Enumerate_Bodies_Example_CPlusPlus_COM.htm)
