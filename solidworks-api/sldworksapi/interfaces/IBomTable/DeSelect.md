---
type: method
interface: IBomTable
member: DeSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, selections]
---

# IBomTable.DeSelect

Deselects this BOM table.

## Signature

```csharp
System.Boolean DeSelect()
```

## Return Value

True if the BOM table is successfully deselected, false if not

## Remarks

Before you use any of the IBomTable methods, activate the BOM table using IBomTable::Attach3. After you finish getting BOM data, use IBomTable::Detach to deactivate the table.

## Availability

SOLIDWORKS 2003 FCS, Revision number 11.0

## See Also

- `IBomTable.Select`
