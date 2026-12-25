---
type: property
interface: IConfiguration
member: NeedsRebuild
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP3
categories: [documents]
readonly: true
---

# IConfiguration.NeedsRebuild

Gets whether the configuration needs to be rebuilt.

## Signature

```csharp
System.Boolean NeedsRebuild {get;}
```

## Return Value

True if the configuration needs to be rebuilt, false if not

## Availability

SOLIDWORKS 2010 SP3, Revision Number 18.3

## Examples

- [Are the Assembly Configurations Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_CSharp.htm)
- [Are the Assembly Configurations Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_VBNET.htm)
- [Are the Assembly Configurations Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_VB.htm)

## See Also

- `IModelDocExtension.NeedsRebuild2`
- `IConfiguration.AddRebuildSaveMark`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
