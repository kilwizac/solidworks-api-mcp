---
type: method
interface: IHoleDataTable
member: GetRowCount
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleDataTable.GetRowCount

Gets the number of rows in this Hole Wizard fastener table.

## Signature

```csharp
System.Boolean GetRowCount(out System.Int32 RowCount)
```

## Parameters

- `RowCount` (System.Int32): Number of rows

## Return Value

True if number of rows successfully retrieved, false if not

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `IHoleDataTable.GetCellData`
- `IHoleDataTable.GetRowData`
