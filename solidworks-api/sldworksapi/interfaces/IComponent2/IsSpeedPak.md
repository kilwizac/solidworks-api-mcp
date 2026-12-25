---
type: property
interface: IComponent2
member: IsSpeedPak
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies]
readonly: true
---

# IComponent2.IsSpeedPak

Gets whether the active configuration for this component is SpeedPak.

## Signature

```csharp
System.Boolean IsSpeedPak {get;}
```

## Return Value

True if the active configuration for this component is SpeedPak, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create SpeedPak for Subassemblies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_CSharp.htm)
- [Create SpeedPak for Subassemblies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VBNET.htm)
- [Create SpeedPak for Subassemblies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VB.htm)

## See Also

- `IAssemblyDoc.CreateSpeedPak`
- `IAssemblyDoc.SetSpeedPakConfigurations`
- `IAssemblyDoc.SetSpeedPakToParent`
- `IAssemblyDoc.UpdateSpeedPak`
- `IAssemblyDoc.UseSpeedPak`
- `IConfiguration.IsSpeedPak`
