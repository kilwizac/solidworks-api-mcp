---
type: method
interface: IAssemblyDoc
member: CreateSpeedPak
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CreateSpeedPak

Creates the specified type of SpeedPak for the active configurations of the selected subassemblies in this assembly.

## Signature

```csharp
System.Boolean CreateSpeedPak(System.Int32 SpeedPakType)
```

## Parameters

- `SpeedPakType` (System.Int32):

  - 1 = Mated
  - 2 = Graphics

## Return Value

True if SpeedPak is created for the active configurations of the selected subassemblies in this assembly, false if not

## Remarks

If a selected subassembly already has SpeedPak, then calling this method again does not create another SpeedPak, regardless if the type of SpeedPak to create is different than the existing SpeedPak.

## Availability

SOLIDWORKS FCS 2017, Revision Number 25.0

## Examples

- [Create SpeedPak for Subassemblies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_CSharp.htm)
- [Create SpeedPak for Subassemblies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VBNET.htm)
- [Create SpeedPak for Subassemblies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_for_Subassemblies_Example_VB.htm)

## See Also

- `IAssemblyDoc.SetSpeedPakConfigurations`
- `IAssemblyDoc.SetSpeedPakToParent`
- `IAssemblyDoc.UpdateSpeedPak`
- `IAssemblyDoc.UseSpeedPak`
- `IComponent2.IsSpeedPak`
- `IConfigurationManager.AddSpeedPak2`
