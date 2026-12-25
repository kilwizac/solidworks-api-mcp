---
type: method
interface: IConfigurationManager
member: AddRebuildSaveMark
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents, file-io]
---

# IConfigurationManager.AddRebuildSaveMark

Adds marks indicating whether the specified configurations need to be rebuilt and their configuration data saved every time the model document is saved.

## Signature

```csharp
System.Boolean AddRebuildSaveMark(System.Int32 WhichConfigurations, System.Object ConfigNames)
```

## Parameters

- `WhichConfigurations` (System.Int32):

  One of the following options in swInConfigurationOpts_e:
  - swAllConfiguration
  - swSpecifyConfiguration
  - swThisConfiguration
  - swSpeedpakConfiguration
- `ConfigNames` (System.Object): Array of configuration names to which to apply the mark; valid only if WhichConfigurations is set to swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

True if configurations marked successfully, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.NeedsRebuild`
- `IModelDoc2.EditRebuild3`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
- `IConfiguration.AddRebuildSaveMark`
- `IConfigurationManager.RemoveMarkForAllConfigurations`
