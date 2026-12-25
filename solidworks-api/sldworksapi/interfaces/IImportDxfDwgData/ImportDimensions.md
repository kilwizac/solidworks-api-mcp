---
type: property
interface: IImportDxfDwgData
member: ImportDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions, documents, file-io]
readonly: false
---

# IImportDxfDwgData.ImportDimensions

Gets or sets whether to import dimension into the part sketch.

## Signature

```csharp
System.Boolean ImportDimensions(System.String Sheet) {get; set;}
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

True to import dimension, false to not

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, dimensions are not imported.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)
