---
type: property
interface: IImportDxfDwgData
member: AddSketchConstraints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io, sketches]
readonly: false
---

# IImportDxfDwgData.AddSketchConstraints

Gets or sets whether constraints are added to the geometry in the part sketch after importing the entities.

## Signature

```csharp
System.Boolean AddSketchConstraints(System.String Sheet) {get; set;}
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

True to add constraints, false to not

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, constraints are not added.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)
