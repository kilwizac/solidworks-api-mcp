---
type: property
interface: IImportDxfDwgData
member: ImportHatch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
readonly: false
---

# IImportDxfDwgData.ImportHatch

Gets or sets whether to import hatch into this part sketch.

## Signature

```csharp
System.Boolean ImportHatch(System.String Sheet) {get; set;}
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

True to import hatch, false to not

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, hatch will be imported.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)
