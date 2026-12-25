---
type: interface
interface: IDisplayStateSetting
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IDisplayStateSetting

Allows access to display state settings.

## Remarks

After accessing this interface:
1. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
2. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the entities.
3. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
4. Get or set one or more of the following properties for the specified display states, entities, and scope:
   - IModelDocExtension::DisplayMode
   - IModelDocExtension::Transparency
   - IModelDocExtension::Visibility
5. Call IModelDocExtension::GetAppearanceSetting to obtain an IAppearanceSetting object.
6. Set the properties in the IAppearanceSetting object.
7. Get or set the material properties for the specified display states, entities, and scope using IModelDocExtension::DisplayStateSpecMaterialPropertyValues.

## Examples

- [Get Display State Settings (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_Example_VB.htm)
- [Get Display State Settings (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_VBNET.htm)
- [Get Display State Settings (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_CSharp.htm)
- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)

## Accessors

- `IModelDocExtension.GetDisplayStateSetting`
