---
type: method
interface: IHoleDataTable
member: GetRowData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleDataTable.GetRowData

Gets data for the specified row of this Hole Wizard fastener table.

## Signature

```csharp
System.Boolean GetRowData(System.Int32 RowIndex, out System.Object RowData)
```

## Parameters

- `RowIndex` (System.Int32): 0-based index of row
- `RowData` (System.Object): Row data

## Return Value

True if row data successfully retrieved, false if not

## Remarks

To set RowIndex, use IHoleDataTable::GetRowCount.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
