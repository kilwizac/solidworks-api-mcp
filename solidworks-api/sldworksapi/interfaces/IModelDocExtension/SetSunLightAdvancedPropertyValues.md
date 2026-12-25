---
type: method
interface: IModelDocExtension
member: SetSunLightAdvancedPropertyValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.SetSunLightAdvancedPropertyValues

Sets the specified sunlight advanced properties.

## Signature

```csharp
System.Boolean SetSunLightAdvancedPropertyValues(System.Double Haze, System.Double SunDiameter, System.Int32 GroundAlbedo, System.Double SkyGamma)
```

## Parameters

- `Haze` (System.Double): 0.0 <= Haze setting < = 1.0
- `SunDiameter` (System.Double): 0.01 < = sun diameter visible in the scene <= 21474836.47
- `GroundAlbedo` (System.Int32): RGB color reflected from the ground upwards
- `SkyGamma` (System.Double): 0.1 <= visible sky Output Gamma <= 100.0

## Return Value

True if successful, false if not

## Remarks

After calling this method, call IModelDocExtension::UpdateSunLight.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IModelDocExtension.GetSunLightAdvancedPropertyValues`
- `IModelDocExtension.SetSunLightSourcePropertyValues`
- `IModelDocExtension.SunLightInformation`
