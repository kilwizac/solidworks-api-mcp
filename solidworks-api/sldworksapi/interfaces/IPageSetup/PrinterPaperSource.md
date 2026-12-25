---
type: property
interface: IPageSetup
member: PrinterPaperSource
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP3
categories: [documents]
readonly: false
---

# IPageSetup.PrinterPaperSource

Gets or sets the printer paper source for this document or sheet.

## Signature

```csharp
System.Int32 PrinterPaperSource {get; set;}
```

## Return Value

Printer paper source (see Remarks)

## Remarks

The property value is one of a set of standard constants defined by the operating system or by a specific printer device; there is no SOLIDWORKS enumeration for these values. See your operating system's and programming language's Help for the details on printers and paper sizes.

## Availability

SoldiWorks 2001Plus SP3, Revision Number 10.3

## See Also

- `IPageSetup.PrinterPaperLength`
- `IPageSetup.PrinterPaperSize`
- `IPageSetup.PrinterPaperWidth`
