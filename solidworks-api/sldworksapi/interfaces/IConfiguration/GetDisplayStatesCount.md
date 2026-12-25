---
type: method
interface: IConfiguration
member: GetDisplayStatesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.GetDisplayStatesCount

Gets the number of display states for this configuration.

## Signature

```csharp
System.Int32 GetDisplayStatesCount()
```

## Return Value

Number of display states for this configuration

## Remarks

Call this method before calling IConfiguration::IGetDisplayStates to determine the size of the array needed.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.IGetDisplayStates`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.RenameDisplayState`
- `IConfiguration.GetDisplayStateBodyProperties`
- `IConfiguration.GetDisplayStateComponentProperties`
- `IConfiguration.GetDisplayStateComponentVisibility`
- `IConfiguration.GetDisplayStateFaceProperties`
- `IConfiguration.GetDisplayStateFeatureProperties`
- `IConfiguration.GetDisplayStateProperties`
