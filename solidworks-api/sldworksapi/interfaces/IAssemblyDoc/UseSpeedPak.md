---
type: method
interface: IAssemblyDoc
member: UseSpeedPak
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.UseSpeedPak

Sets whether to switch the selected subassemblies whose active configuration is the parent configuration of a SpeedPak configuration to the SpeedPak configuration.

## Signature

```csharp
System.Boolean UseSpeedPak()
```

## Return Value

True if the selected subassemblies whose active configuration is the parent configuration of the SpeedPak configuration switch to the SpeedPak configuration, false if not (see Remarks)

## Remarks

This method is only valid if the selected subassemblies are set to the parent configuration of the SpeedPak configuration.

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
- `IDocumentSpecification.UseSpeedPak`
