---
type: property
interface: IDesignTable
member: Updatable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
readonly: false
---

# IDesignTable.Updatable

Gets or sets whether edits to the model update the design table.

## Signature

```csharp
System.Boolean Updatable {get; set;}
```

## Return Value

True if edits to the model update the design table, false if not

## Remarks

You must call:
- IDesignTable::EditFeature before setting this property.
- IDesignTable::UpdateFeature after setting this property.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## Examples

- [Get or Set Whether Edits Update Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_or_Set_Whether_Edits_Update_Design_Table_Example_VB.htm)

## See Also

- `IDesignTable.EditFeature`
- `IDesignTable.EditTable2`
- `IDesignTable.IsActive`
- `IDesignTable.UpdateFeature`
- `IDesignTable.UpdateModel`
- `IDesignTable.UpdateTable`
