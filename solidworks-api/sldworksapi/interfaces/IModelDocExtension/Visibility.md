---
type: property
interface: IModelDocExtension
member: Visibility
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.Visibility

Gets and sets the visibility states for the specified display state setting.

## Signature

```csharp
System.Object Visibility(DisplayStateSetting Setting) {get; set;}
```

## Parameters

- `Setting` (DisplayStateSetting): IDisplayStateSetting

## Return Value

One-dimensional array of visibility states as defined in swVisibilityState_e (see Remarks)

## Remarks

Before calling this method:
1. Call IModelDocExtension::GetDisplayStateSetting to obtain an IDisplayStateSetting.
2. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
3. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the components.
4. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
5. Specify the Setting parameter using the IDisplayStateSetting object.

Each visibility state in the array returned by this method maps to a component in a display state. The size of the returned array is (IDisplayStateSetting::GetEntityCount X IDisplayStateSetting::GetNameCount).

The returned array stores visibility states (VS) for N components in M display states as follows:

Component1 DisplayState1 VS, Component1 DisplayState2 VS,..., Component1 DisplayStateM VS,

Component2 DisplayState1 VS, Component2 DisplayState2 VS,..., Component2 DisplayStateM VS,

...,

ComponentN DisplayState1 VS, ComponentN DisplayState2 VS,..., ComponentN DisplayStateM VS

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Display State Settings (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_Example_VB.htm)
- [Get Display State Settings (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_VBNET.htm)
- [Get Display State Settings (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Settings_CSharp.htm)

## See Also

- `IModelDocExtension.DisplayMode`
- `IModelDocExtension.DisplayStateSpecMaterialPropertyValues`
- `IModelDocExtension.Transparency`
