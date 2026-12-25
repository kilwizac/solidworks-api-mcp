---
type: method
interface: IDesignTable
member: GetTotalColumnCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [documents]
---

# IDesignTable.GetTotalColumnCount

Gets the number of columns in the design table.

## Signature

```csharp
System.Int32 GetTotalColumnCount()
```

## Return Value

Number of columns in the design table

## Remarks

The column index ranges from 1 to the return value.

Before you use any of the IDesignTable methods, use IDesignTable::Attach to activate the IDesignTable. After you finish getting IDesignTable data, use IDesignTable::Detach to deactivate the table.

This method differs from IDesignTable::GetColumnCount in that it counts all the columns in the design table. IDesignTable::GetColumnCount counts only the columns that are currently visible in the IModelView.

To get information outside of the visible region of the design table, get the Microsoft Excel worksheet activated by IDesignTable::Attach. Then, you can use the Microsoft Excel API to make additional queries.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get Microsoft Excel Design Table Worksheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Excel_Design_Table_Worksheet_Example_VB.htm)
- [Get Design Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_CSharp.htm)
- [Get Design Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VBNET.htm)
- [Get Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VB.htm)

## See Also

- `IDesignTable.GetColumnCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetVisibleColumnCount`
- `IDesignTable.GetVisibleLeftColumnNumber`
- `IDesignTable.ColumnHidden`
