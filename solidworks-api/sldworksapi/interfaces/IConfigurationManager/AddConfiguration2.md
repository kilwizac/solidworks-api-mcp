---
type: method
interface: IConfigurationManager
member: AddConfiguration2
returns: Configuration
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IConfigurationManager.AddConfiguration2

Creates a new configuration.

## Signature

```csharp
Configuration AddConfiguration2(System.String Name, System.String Comment, System.String AlternateName, System.Int32 Options, System.String ParentConfigName, System.String Description, System.Boolean Rebuild)
```

## Parameters

- `Name` (System.String): Name of the configuration
- `Comment` (System.String): Comment displayed in Configuration Properties
- `AlternateName` (System.String): Alternate configuration name (i.e., user-specified name); used if Options is set to swConfigurationOptions2_e_UseAlternateName
- `Options` (System.Int32): Combination of one or more configuration options as defined in swConfigurationOptions2_e (see Remarks)
- `ParentConfigName` (System.String): Name of parent configuration
- `Description` (System.String): Text that identifies the configuration
- `Rebuild` (System.Boolean): True to rebuild the model after adding this configuration, false to not

## Return Value

Newly created configuration

## Remarks

The Options argument can be a combination of any of the following values:
- swConfigOption_SuppressByDefault
- swConfigOption_HideByDefault
- swConfigOption_MinFeatureManager
- swConfigOption_UseAlternateName

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work with Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IAssemblyDoc.AddComponentConfiguration`
- `IModelDoc2.AddConfiguration3`
- `IConfiguration.GetChildren`
- `IConfiguration.GetParent`
- `IConfiguration.Name`
- `IConfigurationManager.ActiveConfiguration`
