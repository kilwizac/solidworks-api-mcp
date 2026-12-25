---
type: method
interface: IModelDocExtension
member: PrintOut4
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.PrintOut4

Prints this document without displaying any dialogs or message boxes.

## Signature

```csharp
void PrintOut4(System.String Printer, System.String PrintFileName, System.Object PrintSpecification)
```

## Parameters

- `Printer` (System.String): Name of the printer to which to print (see Remarks)
- `PrintFileName` (System.String): Name of file to which to print (see Remarks)
- `PrintSpecification` (System.Object): IPrintSpecification (see Remarks)

## Remarks

This method supports printing parts, assemblies, and both single and multisheet drawings.

Before calling this method:
1. Call IModelDocExtension::GetPrintSpecification to get the IPrintSpecification object for this document.
2. Set IPrintSpecification::PrintToFile to:
   - true to print to PrintFileName.
   - false to print to Printer.
3. Set other properties on the IPrintSpecification object.
4. Use the IPrintSpecification object to specify PrintSpecification.

If Printer, PrintFileName, and PrintSpecification are not specified, then this method prints to the default printer specified by IModelDoc2::Printer.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Print Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VB.htm)
- [Print Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VBNET.htm)
- [Print Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_CSharp.htm)

## See Also

- `IModelDoc2.PrintDirect`
- `IModelDoc2.PrintPreview`
- `IModelDoc2.ClosePrintPreview`
- `IModelDocExtension.SaveAs`
