---
type: method
interface: IModelDocExtension
member: GetDisplayStateSetting
returns: DisplayStateSetting
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.GetDisplayStateSetting

Gets the display state setting for the specified scope.

## Signature

```csharp
DisplayStateSetting GetDisplayStateSetting(System.Int32 Option)
```

## Parameters

- `Option` (System.Int32): Scope of the display state setting as defined in swDisplayStateOpts_e

## Return Value

IDisplayStateSetting

## Remarks

After calling this method:
1. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
2. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the components.
3. Get or set one or more of the following properties for the specified display states, components, and scope:
   - IModelDocExtension::DisplayMode
   - IModelDocExtension::Transparency
   - IModelDocExtension::Visibility
4. Call IModelDocExtension::GetAppearanceSetting to obtain the IAppearanceSetting object.
5. Set the properties in the IAppearanceSetting object.
6. Get or set the material properties for the specified display states, components, and scope using IModelDocExtension::DisplayStateSpecMaterialPropertyValues.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Display State Settings (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_Example_VB.htm)
- [Get Display State Settings (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_VBNET.htm)
- [Get Display State Settings (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_CSharp.htm)
- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)
