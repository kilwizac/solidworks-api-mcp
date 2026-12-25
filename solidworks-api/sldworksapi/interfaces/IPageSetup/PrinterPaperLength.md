---
type: property
interface: IPageSetup
member: PrinterPaperLength
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP3
categories: [documents]
readonly: false
---

# IPageSetup.PrinterPaperLength

Gets or sets the user-defined printer paper length for this document or sheet.

## Signature

```csharp
System.Int32 PrinterPaperLength {get; set;}
```

## Return Value

Paper length (see Remarks)

## Remarks

Use IPageSetup::PrinterPaperSize to set the printer's paper size. A possible value for IPageSetup::PrinterPaperSize is to have a user-defined paper size. In that case, this property indicates the length of that user-defined paper.

Length is in 0.1mm units. To define a paper that is 250mm long, set Length to 2500.

To get or set the printer paper width, use IPageSetup::PrinterPaperWidth.

## Availability

SOLIDWORKS 2001Plus SP3, Revision Number 10.3

## See Also

- `IPageSetup.PrinterPaperSource`
