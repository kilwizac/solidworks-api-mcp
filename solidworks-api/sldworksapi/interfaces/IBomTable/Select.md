---
type: method
interface: IBomTable
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, selections]
---

# IBomTable.Select

Selects this BOM table and marks it.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, System.Int32 Mark)
```

## Parameters

- `Append` (System.Boolean): True appends the selection list, false replaces the selection list
- `Mark` (System.Int32): Value you want to use as a mark

## Return Value

True if the BOM table is selected, false if not

## Remarks

Before you use any of the IBomTable methods, activate the BOM table using IBomTable::Attach3. After you finish getting BOM data, use IBomTable::Detach to deactivate the table.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBomTable.DeSelect`
