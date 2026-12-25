---
type: method
interface: IDesignTable
member: UpdateTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
---

# IDesignTable.UpdateTable

Applies the changes made to the design table to the model.

## Signature

```csharp
System.Boolean UpdateTable(System.Int32 Type, System.Boolean Close)
```

## Parameters

- `Type` (System.Int32): Type of update as defined in swDesignTableUpdateOptions_e
- `Close` (System.Boolean): True to close the design table, false to not

## Return Value

True if the changes made to the design table update the model, false if not

## Remarks

IDesignTable::UpdateModel is a simplified version of this method.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## Examples

- [Add Row to Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Row_to_Design_Table_Example_VB.htm)
- [Disable Cell Drop-down Lists in Design Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_CSharp.htm)
- [Disable Cell Drop-down Lists in Design Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_VBNET.htm)
- [Disable Cell Drop-down Lists in Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_VB.htm)

## See Also

- `IDesignTable.EditFeature`
- `IDesignTable.EditTable2`
- `IDesignTable.IsActive`
- `IDesignTable.UpdateFeature`
- `IDesignTable.UpdateModel`
- `IDesignTable.Warn`
