---
type: method
interface: IImportDxfDwgData
member: GetPaperSize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetPaperSize

Gets the size of the paper for the drawing.

## Signature

```csharp
void GetPaperSize(System.String Sheet, ref System.Int32 Size, ref System.Double Height, ref System.Double Width)
```

The help page gives `Height`, `Size` and `Width` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Size` (System.Int32): Size as defined in swDwgPaperSizes_e
- `Height` (System.Double): If Size is swDwgPapersUserDefined, then the height of the paper in meters
- `Width` (System.Double): If Size is swDwgPapersUserDefined, then the width of the paper in meters

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.SetPaperSize`
