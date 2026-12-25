---
type: method
interface: ITableAnnotation
member: SetRowVerticalGap
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# ITableAnnotation.SetRowVerticalGap

Sets the gap between the text and the top or bottom of the specified row of this table.

## Signature

```csharp
System.Boolean SetRowVerticalGap(System.Int32 Index, System.Double Gap)
```

## Parameters

- `Index` (System.Int32): Index of row for which to get the height
- `Gap` (System.Double): Gap in system units

## Return Value

True if the gap is set, false if not

## Remarks

Use ITableAnnotation::GetRowVerticalGap to get the size of the gap.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ITableAnnotation.DeleteRow`
- `ITableAnnotation.GetRowHeight`
- `ITableAnnotation.InsertRow`
- `ITableAnnotation.MoveRow`
- `ITableAnnotation.SetRowHeight`
- `ITableAnnotation.RowCount`
- `ITableAnnotation.TotalRowCount`
- `ITableAnnotation.RowHidden`
- `ITableAnnotation.GetLockRowHeight`
- `ITableAnnotation.SetLockRowHeight`
