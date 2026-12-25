---
type: property
interface: IDesignTable
member: RowHidden
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP4
categories: [documents]
readonly: true
---

# IDesignTable.RowHidden

Gets the visibility state of the specified row.

## Signature

```csharp
System.Boolean RowHidden(System.Int32 Row) {get;}
```

## Parameters

- `Row` (System.Int32): Row for which to get its visibility state; 1 is the first row

## Return Value

True if hidden, false if visible

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4

## See Also

- `IDesignTable.AddRow`
- `IDesignTable.GetRowCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetStartRowNumber`
- `IDesignTable.GetVisibleRowCount`
- `IDesignTable.GetVisibleTopRowNumber`
- `IDesignTable.ColumnHidden`
