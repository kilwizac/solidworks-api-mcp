---
type: method
interface: IImportDxfDwgData
member: GetMergePoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetMergePoints

Gets whether near-identical points are merged in the part sketch after entities are imported.

## Signature

```csharp
System.Boolean GetMergePoints(System.String Sheet)
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets

## Return Value

True to merge near-identical points, false to not

## Remarks

This property only supports importing to a part sketch; it does not support importing to a drawing.

By default, points within 0.001mm are merged.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.GetMergeDistance`
- `IImportDxfDwgData.SetMergePoints`
