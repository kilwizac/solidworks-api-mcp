---
type: method
interface: IModelDocExtension
member: PurgeDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.PurgeDisplayState

Purges identical display states so that only unique display states remain.

## Signature

```csharp
System.Boolean PurgeDisplayState()
```

## Return Value

True if identical display states are purged, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create, Unlink, and Purge Display States in Parts (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VBNET.htm)
- [Create, Unlink, and Purge Display States in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_VB.htm)
- [Create, Unlink, and Purge Display States in Parts (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create,_Unlink,_and_Purge_Display_States_in_Part_Example_CSharp.htm)

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.GetDisplayStatesCount`
- `IModelDocExtension.LinkedDisplayState`
