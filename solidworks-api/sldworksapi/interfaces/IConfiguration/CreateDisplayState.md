---
type: method
interface: IConfiguration
member: CreateDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.CreateDisplayState

Creates a display state for this configuration.

## Signature

```csharp
System.Boolean CreateDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Name of display state to create for this configuration

## Return Value

True if the display state is created, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create, Unlink, and Purge Display States in a Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_CSharp.htm)
- [Create, Unlink, and Purge Display States in a Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VBNET.htm)
- [Create, Unlink, and Purge Display States in a Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VB.htm)
- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.GetDisplayStatesCount`
- `IConfiguration.RenameDisplayState`
- `IModelDocExtension.AddDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IAddDisplayStateSpecificRenderMaterial`
- `IConfigurationManager.LinkDisplayStatesToConfigurations`
- `IConfiguration.GetDisplayStates`
