---
type: method
interface: IImportDxfDwgData
member: SetMergePoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.SetMergePoints

Sets whether near-identical points within the specified distance are merged in the part sketch after entities are imported.

## Signature

```csharp
System.Boolean SetMergePoints(System.String Sheet, System.Boolean Merge, System.Double Distance)
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Merge` (System.Boolean): True to merge near-identical points, false to not
- `Distance` (System.Double): Distance to determine whether two points should be merged

## Return Value

True if near-identical points within the specified distance are merged, false if not

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, points within 0.001mm are merged.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF file into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)

## See Also

- `IImportDxfDwgData.GetMergePoints`
- `IImportDxfDwgData.GetMergeDistance`
