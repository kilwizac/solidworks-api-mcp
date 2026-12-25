---
type: property
interface: IPrintSpecification
member: PrinterQueue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# IPrintSpecification.PrinterQueue

Gets or sets the printer to use.

## Signature

```csharp
System.String PrinterQueue {get; set;}
```

## Return Value

Printer name; default is IModelDoc2::Printer

## Remarks

This property is valid only if IPrintSpecification::PrintToFile is set to false.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IPrintSpecification](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IPrintSpecification.html)
