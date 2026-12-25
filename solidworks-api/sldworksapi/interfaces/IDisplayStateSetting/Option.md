---
type: property
interface: IDisplayStateSetting
member: Option
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IDisplayStateSetting.Option

Gets and sets the display state scope for this display state setting.

## Signature

```csharp
System.Int32 Option {get; set;}
```

## Return Value

Scope for this setting as defined in swDisplayStateOpts_e

## Remarks

After calling this method:
1. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
2. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the entities.
3. Get or set one or more of the following properties for the specified display states, entities, and scope:
   - IModelDocExtension::DisplayMode
   - IModelDocExtension::Transparency
   - IModelDocExtension::Visibility
4. Call IModelDocExtension::GetAppearanceSetting to obtain an IAppearanceSetting object.
5. Set the properties in the IAppearanceSetting object.
6. Get or set the material properties for the specified display states, entities, and scope using IModelDocExtension::DisplayStateSpecMaterialPropertyValues.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Display State Settings (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_CSharp.htm)
- [Get Display State Settings (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_VBNET.htm)
- [Get Display State Settings (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_Example_VB.htm)
- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)
