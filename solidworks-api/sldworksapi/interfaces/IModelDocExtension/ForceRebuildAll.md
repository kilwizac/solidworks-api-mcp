---
type: method
interface: IModelDocExtension
member: ForceRebuildAll
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, ui]
---

# IModelDocExtension.ForceRebuildAll

Forces a rebuild of all features in all configurations without activating each configuration.

## Signature

```csharp
System.Boolean ForceRebuildAll()
```

## Return Value

True if all features in all configurations are rebuilt without activating each configuration, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Rebuild All Features in All Configurations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Features_in_All_Configurations_Example_CSharp.htm)
- [Rebuild All Features in All Configurations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Features_in_All_Configurations_Example_VBNET.htm)
- [Rebuild All Features in All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Features_in_All_Configurations_Example_VB.htm)

## See Also

- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.Rebuild`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IConfiguration.NeedsRebuild`
- `IConfiguration.AddRebuildSaveMark`
- `IConfigurationManager.AddRebuildSaveMark`
