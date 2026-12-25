---
type: method
interface: IBomTable
member: GetTotalColumnCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP5
categories: [drawings]
---

# IBomTable.GetTotalColumnCount

Gets the total number of columns in the BOM table.

## Signature

```csharp
System.Int32 GetTotalColumnCount()
```

## Return Value

Total number of columns in the BOM table

## Remarks

This method returns 0 if the BOM is obscured, which may occur when debugging a macro. This is a quirk in Microsoft Excel, which is used by SOLIDWORKS for the BOM functionality.

Before you use any of the IBomTable methods, activate the BOM table using IBomTable::Attach3. After you finish getting BOM data, use IBomTable::Detach to deactivate the table.

## Availability

SOLIDWORKS 2001Plus SP5, Revision Number 10.5

## See Also

- `IBomTable.GetTotalRowCount`
- `IBomTable.GetColumnWidth`
