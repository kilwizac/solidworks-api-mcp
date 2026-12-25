---
type: method
interface: IEnumFaces2
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, geometry]
---

# IEnumFaces2.Next

Gets the next face in the faces enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out Face2 Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of faces for the faces enumeration
- `Rgelt` (Face2): Pointer to an array of faces of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of faces returned from the list; this value can be less than Celt if you asked for more faces than exist, or it can be NULL if no more faces exist

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
