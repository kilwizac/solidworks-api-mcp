---
type: interface
interface: IAppearanceSetting
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IAppearanceSetting

Allows access to visual property settings.

## Remarks

After implementing this interface:
1. Set one or more properties in the IAppearanceSetting object.
2. Call IModelDocExtension::GetDisplayStateSetting to obtain an IDisplayStateSetting object.
3. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
4. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the components.
5. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
6. Get or set the visual properties for the specified display states, components, and scope using IModelDocExtension::DisplayStateSpecMaterialPropertyValues.

## Examples

- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)

## Accessors

- `IModelDocExtension.GetAppearanceSetting`
- `IModelDocExtension.DisplayStateSpecMaterialPropertyValues`
- `ISwScene.FloorSelection`
