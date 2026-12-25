---
type: property
interface: IImportDxfDwgData
member: SheetName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
readonly: false
---

# IImportDxfDwgData.SheetName

Gets or sets the name of the sheet for the drawing.

## Signature

```csharp
System.String SheetName(System.String Sheet) {get; set;}
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

Name of sheet

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_to_Drawing_Example_VB.htm)
