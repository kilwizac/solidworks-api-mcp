---
type: method
interface: IBomTable
member: GetDisplayData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# IBomTable.GetDisplayData

Returns the IDisplayData object for this BOM table.

## Signature

```csharp
System.Object GetDisplayData()
```

## Return Value

Display data for this BOM table

## Remarks

Before you use any of the IBomTable methods, activate the BOM table using IBomTable::Attach3. After you finish getting BOM data, use IBomTable::Detach to deactivate the table.

## See Also

- `IBomTable.IGetDisplayData`
