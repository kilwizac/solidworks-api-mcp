---
type: method
interface: IConfiguration
member: GetDisplayStateComponentVisibility
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# IConfiguration.GetDisplayStateComponentVisibility

Gets the components and their visibilities in the specified display state.

## Signature

```csharp
System.Object GetDisplayStateComponentVisibility(System.String DisplayStateName, System.Boolean Onlyhidden, System.Boolean ToplevelOnly, out System.Object Components)
```

## Parameters

- `DisplayStateName` (System.String): Name of the display state
- `Onlyhidden` (System.Boolean): True to only return visibilities for hidden components, false to return visibilities for all components
- `ToplevelOnly` (System.Boolean): True to get the top-level components only, false to get all components
- `Components` (System.Object): Array of IComponent2s

## Return Value

Array of longs or integers indicating component visibilities; 1 if visible, 0 if hidden

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Display States and Visibilities of Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_CSharp.htm)
- [Get Display States and Visibilities of Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_VBNET.htm)
- [Get Display States and Visibilities of Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_State_Names_and_Visibilites_of_Components_Example_VB.htm)

## See Also

- `IConfiguration.GetDisplayStateBodyProperties`
- `IConfiguration.GetDisplayStateComponentProperties`
- `IConfiguration.GetDisplayStateFaceProperties`
- `IConfiguration.GetDisplayStateFeatureProperties`
- `IConfiguration.GetDisplayStateProperties`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.GetDisplayStatesCount`
