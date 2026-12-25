---
type: method
interface: ITableAnnotation
member: GetRowVerticalGap
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# ITableAnnotation.GetRowVerticalGap

Gets the gap between the text and the top or bottom of the specified row of this table.

## Signature

```csharp
System.Double GetRowVerticalGap(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of row for which to get the height

## Return Value

Gap in system units

## Remarks

Use ITableAnnotation::SetRowVerticalGap to set the size of the gap.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.SetLockRowHeight`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.RowHidden`
