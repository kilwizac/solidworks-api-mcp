---
type: method
interface: IModelDocExtension
member: GetSunLightAdvancedPropertyValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.GetSunLightAdvancedPropertyValues

Gets the specified sunlight advanced properties.

## Signature

```csharp
System.Boolean GetSunLightAdvancedPropertyValues(out System.Double Haze, out System.Double SunDiameter, out System.Int32 GroundAlbedo, out System.Double SkyGamma)
```

## Parameters

- `Haze` (System.Double): 0.0 <= Haze setting < = 1.0
- `SunDiameter` (System.Double): 0.01 < = sun diameter visible in the scene <= 21474836.47
- `GroundAlbedo` (System.Int32): RGB color reflected from the ground upwards
- `SkyGamma` (System.Double): 0.1 <= visible sky Output Gamma <= 100.0

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get and Set Sunlight Source Property Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VB.htm)
- [Get and Set Sunlight Source Property Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VBNET.htm)
- [Get and Set Sunlight Source Property Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_CSharp.htm)

## See Also

- `IModelDocExtension.SetSunLightAdvancedPropertyValues`
- `IModelDocExtension.UpdateSunLight`
- `IModelDocExtension.GetSunLightSourcePropertyValues`
- `IModelDocExtension.SunLightInformation`
