---
type: method
interface: IEnumDocuments2
member: Next
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core]
---

# IEnumDocuments2.Next

Gets the next document in the documents enumeration.

## Signature

```csharp
void Next(System.Int32 Celt, out ModelDoc2 Rgelt, ref System.Int32 PceltFetched)
```

The help page gives `PceltFetched` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Celt` (System.Int32): Number of documents for the documents enumeration
- `Rgelt` (ModelDoc2): Pointer to an array of documents of size Celt
- `PceltFetched` (System.Int32): Pointer to the number of documents returned from the list; this value can be less than Celt if you ask for more documents than exist, or it can be NULL if no more documents exist.

## Remarks

For use in in-process DLLs only.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get List of Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_of_Open_Documents_Example_CPlusPlus_COM.htm)
- [Traverse All Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Open_Documents_Example_CPlusPlus_COM.htm)
