---
type: property
interface: IConfiguration
member: AddRebuildSaveMark
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents, file-io]
readonly: false
---

# IConfiguration.AddRebuildSaveMark

Adds or removes the mark indicating whether the configuration needs to be rebuilt and its configuration data saved every time you save the model document.

## Signature

```csharp
System.Boolean AddRebuildSaveMark {get; set;}
```

## Return Value

True to mark the configuration as needing to be rebuilt and its configuration data saved every time you save the model document, false to mark the configuration as not needing to be rebuilt and its configuration data not saved every time you save the model document

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Save Configuration Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_CSharp.htm)
- [Save Configuration Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VBNET.htm)
- [Save Configuration Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VB.htm)

## See Also

- `IConfiguration.NeedsRebuild`
- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
- `IConfigurationManager.AddRebuildSaveMark`
- `IConfigurationManager.RemoveMarkForAllConfigurations`
