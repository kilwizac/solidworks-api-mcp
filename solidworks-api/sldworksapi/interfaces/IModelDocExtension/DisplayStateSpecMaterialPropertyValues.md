---
type: property
interface: IModelDocExtension
member: DisplayStateSpecMaterialPropertyValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.DisplayStateSpecMaterialPropertyValues

Gets and sets the appearance settings for the specified display state setting.

## Signature

```csharp
System.Object DisplayStateSpecMaterialPropertyValues(DisplayStateSetting Setting) {get; set;}
```

## Parameters

- `Setting` (DisplayStateSetting): IDisplayStateSetting (see Remarks)

## Return Value

One-dimensional array of IAppearanceSettings (see Remarks)

## Remarks

Before using this method to get or set appearance settings:
1. Call IModelDocExtension::GetDisplayStateSetting to obtain an IDisplayStateSetting object.
2. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
3. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the components.
4. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
5. Specify the Setting parameter using the IDisplayStateSetting object.

Each IAppearanceSetting in the array returned by this method maps to a component in a display state. The size of the returned array is (IDisplayStateSetting::GetEntityCount * IDisplayStateSetting::GetNameCount).

The returned array stores appearance settings (AS) for N components in M display states as follows:

Component1 DisplayState1 AS, Component1 DisplayState2 AS,..., Component1 DisplayStateM AS,

Component2 DisplayState1 AS, Component2 DisplayState2 AS,..., Component2 DisplayStateM AS,

...

ComponentN DisplayState1 AS, ComponentN DisplayState2 AS,..., ComponentN DisplayStateM AS

Before using this method to set appearance settings:
1. Perform steps1-5 as described above.
2. Call IModelDocExtension::GetAppearanceSetting to obtain an IAppearanceSetting object.
3. Set the properties in the IAppearanceSetting object for the component in the display state.
4. Repeat steps 2 and 3 for each component in each display state.
5. Create an array of the IAppearanceSetting objects in the order described above.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)

## See Also

- `IModelDocExtension.DisplayMode`
- `IModelDocExtension.Transparency`
- `IModelDocExtension.Visibility`
