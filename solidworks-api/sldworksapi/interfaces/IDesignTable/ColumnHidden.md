---
type: property
interface: IDesignTable
member: ColumnHidden
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP4
categories: [documents]
readonly: true
---

# IDesignTable.ColumnHidden

Gets the visibility state of the specified column.

## Signature

```csharp
System.Boolean ColumnHidden(System.Int32 Col) {get;}
```

## Parameters

- `Col` (System.Int32): Column for which to get its visibility state; 1 is the first column

## Return Value

True if hidden, false if visible

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4

## See Also

- `IDesignTable.GetColumnCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetTotalColumnCount`
- `IDesignTable.GetVisibleColumnCount`
- `IDesignTable.GetVisibleLeftColumnNumber`
- `IDesignTable.RowHidden`
