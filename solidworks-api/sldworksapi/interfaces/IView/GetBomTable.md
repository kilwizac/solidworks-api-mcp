---
type: method
interface: IView
member: GetBomTable
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.GetBomTable

Gets the BOM table found in this drawing view.

## Signature

```csharp
System.Object GetBomTable()
```

## Return Value

BOM table

## Remarks

This method only returns a BOM table if there is a Microsoft Excel-based BOM for the drawing view.

## See Also

- `IView.InsertBomTable`
- `IView.InsertBomTable2`
- `IView.IGetBomTable`
- `IView.GetKeepLinkedToBOM`
- `IView.GetKeepLinkedToBOMName`
- `IView.IInsertBomTable`
