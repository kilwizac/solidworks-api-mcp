---
type: method
interface: IPrintSpecification
member: AddPrintRange
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# IPrintSpecification.AddPrintRange

Adds a range of pages to print.

## Signature

```csharp
void AddPrintRange(System.Int32 FirstPage, System.Int32 LastPage)
```

## Parameters

- `FirstPage` (System.Int32): First page of print range
- `LastPage` (System.Int32): Last page of print range

## Remarks

Call this method multiple times to specify multiple ranges of pages to print.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IPrintSpecification](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IPrintSpecification.html)

## See Also

- `IPrintSpecification.ResetPrintRange`
- `IPrintSpecification.PrintRange`
