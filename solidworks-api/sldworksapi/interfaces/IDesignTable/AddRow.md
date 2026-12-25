---
type: method
interface: IDesignTable
member: AddRow
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [documents]
---

# IDesignTable.AddRow

Adds a row to the design table.

## Signature

```csharp
System.Boolean AddRow(System.Object CellValues)
```

## Parameters

- `CellValues` (System.Object): Array of the cell values

## Return Value

True if the row was successfully added, false if not

## Remarks

Do not use IDesignTable::Attach or IDesignTable::Detach with this method. Instead, use IDesignTable::EditTable2 and IDesignTable::UpdateTable.

## Availability

SOLIDWORKS 2001 SP01, Revision Number 8.1

## Examples

- [Add Row to Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Row_to_Design_Table_Example_VB.htm)

## See Also

- `IDesignTable.GetRowCount`
- `IDesignTable.GetTotalRowCount`
- `IDesignTable.GetVisibleRowCount`
- `IDesignTable.GetVisibleTopRowNumber`
- `IDesignTable.SetRowChanged`
- `IDesignTable.RowHidden`
- `IDesignTable.AutoAddNewConfigs`
- `IDesignTable.AutoAddNewParams`
