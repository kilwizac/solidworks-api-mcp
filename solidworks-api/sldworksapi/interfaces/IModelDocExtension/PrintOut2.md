---
type: method
interface: IModelDocExtension
member: PrintOut2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.PrintOut2

Obsolete. Superseded by IModelDocExtension::PrintOut3.

## Signature

```csharp
void PrintOut2(System.Object PageArray, System.Int32 Copies, System.Boolean Collate, System.String Printer, System.String PrintFileName)
```

## Parameters

- `PageArray` (System.Object): Range of pages to print (see Remarks)
- `Copies` (System.Int32): Number of copies to print
- `Collate` (System.Boolean): True to collate copies, false to not
- `Printer` (System.String): Name of the printer queue (see Remarks)
- `PrintFileName` (System.String): Name of file to print to instead of Printer

## Remarks

This method supports printing parts, assemblies, and both single and multisheet drawings.

PageArray

For a part or assembly, the PageArray argument is ignored. No dialogs or message boxes are displayed.

PageArray contains any number of pairs of values, each pair indicating the start page and end page of a range of pages to print. For example, to print sheets 1, 2, 3, 6, and 7 of a drawing, the array should contain 4 elements; 1, 3, 6, 7. This means to print pages 1-3 and 6-7. A range can be 5, 5, which means to print just page 5. If the array contains only one value, only that page is printed. If that one element is 0, then all sheets are printed.

If PageArray is an empty array, then all sheets are printed. Also, the array can contain just a one value, rather than an array, in which case only that page is printed, just like passing in an array containing only one value.

PrintFileName

To print to a file instead to a printer, set PrintFileName to a non-empty name.

If the PrintFileName is empty, then the document is printed to the printer specified in Printer. If that string is empty, then the document is printed to the default printer for this document. Use IModelDoc2::Printer to get or set this value.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Print Drawing and Save As PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_and_Save_as_PDF_Example_VB.htm)
- [Print Drawing Document to File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_Document_to_File_Example_VB.htm)

## See Also

- `IModelDoc2.PrintDirect`
- `IModelDoc2.PrintPreview`
- `IModelDoc2.ClosePrintPreview`
- `IModelDocExtension.IPrintOut2`
