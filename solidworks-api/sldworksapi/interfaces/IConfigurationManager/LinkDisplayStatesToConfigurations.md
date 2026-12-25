---
type: property
interface: IConfigurationManager
member: LinkDisplayStatesToConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP3
categories: [documents]
readonly: false
---

# IConfigurationManager.LinkDisplayStatesToConfigurations

Gets or sets whether to link or unlink display states to or from the active configuration.

## Signature

```csharp
System.Boolean LinkDisplayStatesToConfigurations {get; set;}
```

## Return Value

True to keep specific display states linked to the active configuration, false to unlink specific display states and make all display states available to the active configuration

## Availability

SOLIDWORKS 2012 SP03, Revision Number 20.3

## Examples

- [Link Display States to Configurations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Display_States_to_Configurations_Example_CSharp.htm)
- [Link Display States to Configurations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Display_States_to_Configurations_Example_VBNET.htm)
- [Link Display States to Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Display_States_to_Configurations_Example_VB.htm)

## See Also

- `IComponent2.ReferencedDisplayState`
- `IConfiguration.ApplyDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.IGetDisplayStates`
- `IModelDocExtension.LinkedDisplayState`
- `IPartDoc.RemoveAllDisplayStates`
- `DAssemblyDocEvents_ActiveDisplayStateChangePostNotifyEventHandler`
- `DAssemblyDocEvents_ActiveDisplayStateChangePreNotifyEventHandler`
- `DPartDocEvents_ActiveDisplayStateChangePostNotifyEventHandler`
- `DPartDocEvents_ActiveDisplayStateChangePreNotifyEventHandler`
