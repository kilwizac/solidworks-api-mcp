---
type: method
interface: IImportDxfDwgData
member: GetPosition
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetPosition

Gets the position of the entities created in the drawing.

## Signature

```csharp
void GetPosition(System.String Sheet, ref System.Int32 Positioning, ref System.Double X, ref System.Double Y)
```

The help page gives `Positioning`, `X` and `Y` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Positioning` (System.Int32): Position as defined in swDwgImportEntitiesPositioning_e
- `X` (System.Double): X coordinate of the origin of the imported drawing
- `Y` (System.Double): Y coordinate of the origin of the imported drawing

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.SetPosition`
