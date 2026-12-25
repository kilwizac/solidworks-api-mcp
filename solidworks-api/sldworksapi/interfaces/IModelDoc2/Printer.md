---
type: property
interface: IModelDoc2
member: Printer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
readonly: false
---

# IModelDoc2.Printer

Gets or sets the default printer for this document.

## Signature

```csharp
System.String Printer {get; set;}
```

## Return Value

Name of the printer, which is case-sensitive

## Remarks

IModelDoc2::PrintDirect, IModelDocExtension::PrintOut2, and IModelDocExtension::IPrintOut2 use this setting if you pass an empty string to printer.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ClosePrintPreview`
- `IModelDoc2.PrintPreview`
