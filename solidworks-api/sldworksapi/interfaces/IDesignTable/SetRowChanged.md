---
type: method
interface: IDesignTable
member: SetRowChanged
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP4
categories: [documents]
---

# IDesignTable.SetRowChanged

Sets the number of the row that was changed.

## Signature

```csharp
void SetRowChanged(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): Number of row that changed

## Remarks

Setting the number of the row that changed provides significant performance gains for products like CD Catalog Viewer, a component of 3D PartStream.NET.

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4

## See Also

- `IDesignTable.AddRow`
- `IDesignTable.GetRowCount`
- `IDesignTable.GetStartRowNumber`
- `IDesignTable.GetTotalRowCount`
- `IDesignTable.GetVisibleRowCount`
- `IDesignTable.GetVisibleTopRowNumber`
- `IDesignTable.RowHidden`
