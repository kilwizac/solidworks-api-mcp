---
type: property
interface: IBomFeature
member: DisplayAsOneItem
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [drawings, features]
readonly: false
---

# IBomFeature.DisplayAsOneItem

Gets or sets whether all of the configurations appear with the same item number if the BOM table contains components that have multiple configurations.

## Signature

```csharp
System.Boolean DisplayAsOneItem {get; set;}
```

## Return Value

True if different configurations are displayed as the same item number, false if not

## Remarks

This property corresponds to the Part Configuration Grouping > Display as one item number check box in the Bill of Materials PropertyManager, which displays when you create or edit a BOM table in an assembly drawing.

This property applies to top-level only BOM tables. Use IBomFeature::TableType to determine the BOM table type.

## Availability

SOLIDWORKS 2004 SP2 and later

## Examples

- [IBomFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBomFeature.html)

## See Also

- `IBomFeature.PartConfigurationGrouping`
