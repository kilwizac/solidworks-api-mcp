---
type: method
interface: IAssemblyDoc
member: SetSpeedPakToParent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.SetSpeedPakToParent

Switches the selected subassemblies from the SpeedPak configuration to the parent configuration of the SpeedPak configuration.

## Signature

```csharp
System.Boolean SetSpeedPakToParent()
```

## Return Value

True if the selected subassemblies switch from the SpeedPak configuration to the parent configuration of the SpeedPak configuration, false if not

## Remarks

To switch back to the SpeedPak configuration, use IAssemblyDoc::UseSpeedPak.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create SpeedPak for Subassemblies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_CSharp.htm)
- [Create SpeedPak for Subassemblies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VBNET.htm)
- [Create SpeedPak for Subassemblies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VB.htm)

## See Also

- `IAssemblyDoc.CreateSpeedPak`
- `IAssemblyDoc.SetSpeedPakConfigurations`
- `IAssemblyDoc.UpdateSpeedPak`
- `IComponent2.IsSpeedPak`
