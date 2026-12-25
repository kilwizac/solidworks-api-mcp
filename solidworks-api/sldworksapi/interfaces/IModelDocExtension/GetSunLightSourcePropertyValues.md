---
type: method
interface: IModelDocExtension
member: GetSunLightSourcePropertyValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
---

# IModelDocExtension.GetSunLightSourcePropertyValues

Gets the property values for a sunlight source.

## Signature

```csharp
System.Boolean GetSunLightSourcePropertyValues(out MathVector NorthDirection, out System.Double NorthLatitude, out System.Double EastLongitude, out System.Double TimeZone, out System.String DateTime)
```

## Parameters

- `NorthDirection` (MathVector): IMathVector; north direction of the sunlight source
- `NorthLatitude` (System.Double): North latitude of the sunlight source
- `EastLongitude` (System.Double): East longitude of the sunlight source
- `TimeZone` (System.Double): Standard time zone of the sunlight source
- `DateTime` (System.String): Date and time stamp in the specified TimeZone

## Return Value

True if getting the value is successful, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get and Set Sunlight Source Property Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VB.htm)
- [Get and Set Sunlight Source Property Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VBNET.htm)
- [Get and Set Sunlight Source Property Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_CSharp.htm)

## See Also

- `IModelDocExtension.SetSunLightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDocExtension.GetSunLightAdvancedPropertyValues`
