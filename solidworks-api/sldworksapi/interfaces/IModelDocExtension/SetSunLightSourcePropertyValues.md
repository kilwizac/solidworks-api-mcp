---
type: method
interface: IModelDocExtension
member: SetSunLightSourcePropertyValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
---

# IModelDocExtension.SetSunLightSourcePropertyValues

Sets the property values for a sunlight source.

## Signature

```csharp
System.Boolean SetSunLightSourcePropertyValues(MathVector NorthDirection, System.Double NorthLatitude, System.Double EastLongitude, System.Double TimeZone, System.String DateTime)
```

## Parameters

- `NorthDirection` (MathVector): IMathVector; north direction of the sunlight source
- `NorthLatitude` (System.Double): North latitude of the sunlight source
- `EastLongitude` (System.Double): East longitude of the sunlight source
- `TimeZone` (System.Double): Standard time zone of the sunlight source
- `DateTime` (System.String): Date and time stamp in the specified TimeZone

## Return Value

True if sunlight source property values are successfully set, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get and Set Sunlight Source Property Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VB.htm)
- [Get and Set Sunlight Source Property Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VBNET.htm)
- [Get and Set Sunlight Source Property Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_CSharp.htm)

## See Also

- `IModelDoc2.SetLightSourcePropertyValuesVB`
- `IModelDocExtension.GetSunLightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDocExtension.SetSunLightAdvancedPropertyValues`
