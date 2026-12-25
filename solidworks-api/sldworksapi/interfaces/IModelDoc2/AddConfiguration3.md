---
type: method
interface: IModelDoc2
member: AddConfiguration3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.AddConfiguration3

Adds a new configuration to this model document.

## Signature

```csharp
System.Object AddConfiguration3(System.String Name, System.String Comment, System.String AlternateName, System.Int32 Options)
```

## Parameters

- `Name` (System.String): Name of the new configuration
- `Comment` (System.String): Comment displayed in Configuration Properties
- `AlternateName` (System.String): Alternate configuration name; used if swConfigOption_UseAlternateName is set to true
- `Options` (System.Int32): Combination of one or more configuration options as defined in swConfigurationOptions2_e

## Return Value

Newly created configuration

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Configuration and Promote Child Components in BOM (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_CSharp.htm)
- [Add Configuration and Promote Child Components in BOM (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_VBNET.htm)
- [Add Configuration and Promote Child Components in BOM (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_VB.htm)

## See Also

- `IModelDoc2.GetConfigurationByName`
- `IModelDoc2.IGetConfigurationByName`
- `IModelDoc2.DeleteConfiguration2`
- `IModelDoc2.EditConfiguration3`
- `IModelDoc2.GetConfigurationCount`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.IAddConfiguration3`
- `IModelDoc2.IGetConfigurationNames`
- `IModelDoc2.ShowConfiguration2`
- `IConfiguration`
- `IConfigurationManager`
- `IModelDoc2.ConfigurationManager`
