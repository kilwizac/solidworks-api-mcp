---
type: method
interface: IFeature
member: SetBodiesToKeep
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IFeature.SetBodiesToKeep

Set the bodies to keep and their configurations for features that create multiple bodies in parts and assemblies.

## Signature

```csharp
void SetBodiesToKeep(System.Boolean AllBodies, System.Object BodiesToKeep, System.Int32 ConfigOption, System.Object ConfigNames)
```

## Parameters

- `AllBodies` (System.Boolean): True to keep all bodies, false to not
- `BodiesToKeep` (System.Object): Array of bodies to keep
- `ConfigOption` (System.Int32): Configuration options as defined in swInConfigurationOpts_e
- `ConfigNames` (System.Object): Array of configuration names

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Cut Body and Keep All Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_CSharp.htm)
- [Cut Body and Keep All Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_VBNET.htm)
- [Cut Body and Keep All Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_VB.htm)

## See Also

- `DAssemblyDocEvents_PromptBodiesToKeepNotifyEventHandler`
- `DPartDocEvents_PromptBodiesToKeepNotifyEventHandler`
