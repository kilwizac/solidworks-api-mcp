---
type: method
interface: IImportDxfDwgData
member: GetMergeDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetMergeDistance

Gets whether points that are within the specified distance are merged in the part sketch after entities are imported.

## Signature

```csharp
System.Double GetMergeDistance(System.String Sheet)
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

Distance to determine whether two points should be merged

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, points within 0.001mm are merged.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)

## See Also

- `IImportDxfDwgData.GetMergePoints`
- `IImportDxfDwgData.SetMergePoints`
