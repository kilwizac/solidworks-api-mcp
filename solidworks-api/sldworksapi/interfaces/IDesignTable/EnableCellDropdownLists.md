---
type: property
interface: IDesignTable
member: EnableCellDropdownLists
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents]
readonly: false
---

# IDesignTable.EnableCellDropdownLists

Gets or sets whether to enable cell drop-down lists in the design table.

## Signature

```csharp
System.Boolean EnableCellDropdownLists {get; set;}
```

## Return Value

True to enable cell drop-down lists in the design table, false to disable them

## Remarks

You must call:
- IDesignTable::EditFeature before setting this property.
- IDesignTable::UpdateFeature after setting this property.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Disable Cell Drop-down Lists in Design Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_CSharp.htm)
- [Disable Cell Drop-down Lists in Design Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_VBNET.htm)
- [Disable Cell Drop-down Lists in Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Cell_Drop-down_Lists_in_Design_Table_Example_VB.htm)
