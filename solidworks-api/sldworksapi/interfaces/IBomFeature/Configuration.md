---
type: property
interface: IBomFeature
member: Configuration
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, features]
readonly: false
---

# IBomFeature.Configuration

Gets or sets the name of configuration for this BOM table.

## Signature

```csharp
System.String Configuration {get; set;}
```

## Return Value

Name of the configuration shown in the BOM table

## Remarks

You can only use this property for BOM tables that show one configuration at a time, such as for parts and indented subassembly style BOM tables.

You cannot use this property for top-level only BOM tables because information on multiple configurations can be shown at once in that style table. In that scenario, getting this property returns an empty string and setting the property has no effect. Use the IBomFeature::GetConfigurationCount, IBomFeature::GetConfigurations, IBomFeature::IGetConfigurations, IBomFeature::SetConfigurations, or IBomFeature::ISetConfigurations for that type of table.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## Examples

See IBomFeature examples.

- [Insert BOM Table and BOM Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_BOM_Balloon_Example_VBNET.htm)
- [Insert BOM Table and BOM Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_BOM_Balloon_Example_VB.htm)
