---
type: method
interface: IImportDxfDwgData
member: GetSheetScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetSheetScale

Gets the sheet scale for the drawing.

## Signature

```csharp
void GetSheetScale(System.String Sheet, ref System.Double Numerator, ref System.Double Denominator)
```

The help page gives `Denominator` and `Numerator` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Numerator` (System.Double): Numerator of the scale
- `Denominator` (System.Double): Denominator of the scale

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.SetSheetScale`
