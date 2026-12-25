---
type: method
interface: IConfiguration
member: GetDisplayStates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.GetDisplayStates

Gets the names of the display states for this configuration.

## Signature

```csharp
System.Object GetDisplayStates()
```

## Return Value

Array of the names of the display states for this configuration

## Remarks

The first name in the list is the active display state. If more than one display state is active in the current model, call IComponent2::ReferencedDisplayState to obtain the active display state for each component in the model that references this configuration.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)
- [Get Display States and Visibilities of Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_CSharp.htm)
- [Get Display States and Visibilities of Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_VBNET.htm)
- [Get Display States and Visibilities of Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_VB.htm)

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.GetDisplayStatesCount`
- `IConfiguration.IGetDisplayStates`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.RenameDisplayState`
- `IConfiguration.CreateDisplayState`
- `IConfigurationManager.LinkDisplayStatesToConfigurations`
- `IConfiguration.GetDisplayStateBodyProperties`
- `IConfiguration.GetDisplayStateComponentProperties`
- `IConfiguration.GetDisplayStateComponentVisibility`
- `IConfiguration.GetDisplayStateFaceProperties`
- `IConfiguration.GetDisplayStateFeatureProperties`
- `IConfiguration.GetDisplayStateProperties`
