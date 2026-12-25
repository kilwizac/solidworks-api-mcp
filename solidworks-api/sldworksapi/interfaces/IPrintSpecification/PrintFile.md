---
type: property
interface: IPrintSpecification
member: PrintFile
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents, file-io]
readonly: false
---

# IPrintSpecification.PrintFile

Gets or sets the path and file name to which to print the document.

## Signature

```csharp
System.String PrintFile {get; set;}
```

## Return Value

File name; default file name is output.prn

## Remarks

This property is valid only if IPrintSpecification::PrintToFile is set to true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
