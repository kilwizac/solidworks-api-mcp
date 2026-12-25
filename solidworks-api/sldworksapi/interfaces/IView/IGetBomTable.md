---
type: method
interface: IView
member: IGetBomTable
returns: BomTable
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.IGetBomTable

Gets the BOM table found in this drawing view.

## Signature

```csharp
BomTable IGetBomTable()
```

## Return Value

BOM table

## Remarks

This method only returns a BOM table if there is a Microsoft Excel-based BOM for the drawing view.

## See Also

- `IView.GetBomTable`
- `IView.InsertBomTable`
- `IView.InsertBomTable2`
- `IView.GetKeepLinkedToBOM`
- `IView.GetKeepLinkedToBOMName`
- `IView.IInsertBomTable`
