---
type: property
interface: IModelDocExtension
member: LinkedDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.LinkedDisplayState

Gets or sets whether a display state is linked in this part.

## Signature

```csharp
System.Boolean LinkedDisplayState {get; set;}
```

## Return Value

True if linked, false if not linked

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create, Unlink, and Purge Display States in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VBNET.htm)
- [Create, Unlink, and Purge Display States in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VB.htm)
- [Create, Unlink, and Purge Display States in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_CSharp.htm)

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.GetDisplayStatesCount`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IModelDocExtension.PurgeDisplayState`
- `IConfigurationManager.LinkDisplayStatesToConfigurations`
