---
type: method
interface: IModelDocExtension
member: EditRebuildAll
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, ui]
---

# IModelDocExtension.EditRebuildAll

Rebuilds only those features that need to be rebuilt in all configurations without activating each configuration.

## Signature

```csharp
System.Boolean EditRebuildAll()
```

## Return Value

True if only those features that need to be rebuilt are rebuilt in all configurations without activating each configuration, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Rebuild All Configurations Without Activating Each Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Configurations_Without_Activating_Each_Configuration_Example_CSharp.htm)
- [Rebuild All Configurations Without Activating Each Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Configurations_Without_Activating_Each_Configuration_Example_VBNET.htm)
- [Rebuild All Configurations Without Activating Each Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Configurations_Without_Activating_Each_Configuration_Example_VB.htm)

## See Also

- `IModelDocExtension.ForceRebuildAll`
- `IModelDocExtension.Rebuild`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IConfiguration.NeedsRebuild`
- `IConfiguration.AddRebuildSaveMark`
- `IConfigurationManager.AddRebuildSaveMark`
