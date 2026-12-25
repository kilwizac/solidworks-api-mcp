---
type: property
interface: IDisplayStateSetting
member: Names
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IDisplayStateSetting.Names

Gets and sets the display state names for this display state setting.

## Signature

```csharp
System.Object Names {get; set;}
```

## Return Value

Array of display state names

## Remarks

After calling this method:
1. Call IDisplayStateSetting::Entities to specify the entities.
2. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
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

- [Get Display State Settings (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_Example_VB.htm)
- [Get Display State Settings (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_VBNET.htm)
- [Get Display State Settings (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_CSharp.htm)
- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)

## See Also

- `IDisplayStateSetting.IGetNames`
- `IDisplayStateSetting.ISetNames`
