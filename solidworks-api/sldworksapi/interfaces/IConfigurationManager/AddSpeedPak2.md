---
type: method
interface: IConfigurationManager
member: AddSpeedPak2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IConfigurationManager.AddSpeedPak2

Creates a SpeedPak configuration that includes all faces and the specified threshold of parts or bodies for the active assembly configuration.

## Signature

```csharp
System.Object AddSpeedPak2(System.Int32 Type, System.Double PartThreshold)
```

## Parameters

- `Type` (System.Int32):

  Selection type:
  - 1 = Geometry
  - 2 = Graphics
- `PartThreshold` (System.Double): 1.0 >= Double value for part or body selection threshold >= 0.0; 1.0 selects nothing, and 0.0 selects all (see Remarks)

## Return Value

SpeedPak configuration

## Remarks

PartThreshold corresponds to the value of the Bodies to Include slider on the SpeedPak PropertyManager page.

This method includes all faces in the SpeedPak configuration.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create a SpeedPak Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_Example_VB.htm)
- [Create a Speedpak Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_SpeedPak_Example_VBNET.htm)
- [Create a Speedpak Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Speedpak_Example_CSharp.htm)

## See Also

- `IConfiguration.IsSpeedPak`
- `IConfiguration.UpdateSpeedPak`
- `IAssemblyDoc.CreateSpeedPak`
