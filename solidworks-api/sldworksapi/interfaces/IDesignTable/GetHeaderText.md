---
type: method
interface: IDesignTable
member: GetHeaderText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDesignTable.GetHeaderText

Gets the header text for the specified column.

## Signature

```csharp
System.String GetHeaderText(System.Int32 Col)
```

## Parameters

- `Col` (System.Int32): 0-based column number with the header text

## Return Value

Text string from the column header

## Remarks

Before you use any of the design table methods, you must first activate the design table using IDesignTable::Attach. After you are finished getting design table data, you can deactivate the table using IDesignTable::Detach.

## See Also

- `IDesignTable.GetColumnCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetTotalColumnCount`
- `IDesignTable.GetVisibleColumnCount`
- `IDesignTable.GetVisibleLeftColumnNumber`
- `IDesignTable.ColumnHidden`
