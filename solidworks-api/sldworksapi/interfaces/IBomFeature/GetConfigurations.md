---
type: method
interface: IBomFeature
member: GetConfigurations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, features]
---

# IBomFeature.GetConfigurations

Gets the configurations available to this BOM table or used in this BOM table.

## Signature

```csharp
System.Object GetConfigurations(System.Boolean OnlyVisible, ref System.Object Visible)
```

The help page gives `Visible` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `OnlyVisible` (System.Boolean): True to get the names of configurations currently displayed in this table, false to get the names of configurations available to this table
- `Visible` (System.Object): Array of BOOLEANs indicating the visibility of the configurations

## Return Value

Array of strings of the names of the configurations

## Remarks

Although this method works on all styles of BOM tables (top-level only, parts-only, indented subassemblies), it is only necessary for top-level only style tables. For the other style tables, where only a single configuration is shown at a time, using IBomFeature::Configuration is simpler and more efficient.

The view associated with this BOM can contain a model with multiple configurations. For a top-level only style BOM table, there can be several Quantity columns, each showing the results for a different configuration. For the other styles of BOM tables, only a particular configuration can be shown in the table, and that configuration can be changed. To determine the BOM table style, use the IBomFeature::TableType property.

| If OnlyVisible is... | Then Names contains the names of... | And Visible... |
|---|---|---|
| True | Only the configurations currently shown in the BOM table. For a top-level only style BOM table, this could be any number of configurations. For the other styles of BOM tables, it is one configuration name. | Can be passed in as NULL. If it is passed in as non-NULL, the array contains True for all items. |
| False | All configurations available. | Contains BOOLEANs that correspond to each item in Names indicating if that particular configuration is shown in the BOM table or not. |

To get the number of configurations, use IBomFeature::GetConfigurationCount.

To set the configurations, use IBomFeature::SetConfigurations.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## Examples

- [Insert BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_CSharp.htm)
- [Insert BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_VBNET.htm)
- [Insert BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_Example_VB.htm)

## See Also

- `IBomFeature.IGetConfigurations`
- `IBomFeature.SetConfigurations`
