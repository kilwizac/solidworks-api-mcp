---
type: property
interface: IModelDocExtension
member: SunLightInformation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
readonly: true
---

# IModelDocExtension.SunLightInformation

Gets the specified sunlight information.

## Signature

```csharp
System.Double SunLightInformation(System.Int32 Type) {get;}
```

## Parameters

- `Type` (System.Int32): Sunlight information as defined by swSunlightInfoType_e

## Return Value

Sunlight information

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get and Set Sunlight Source Property Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VB.htm)
- [Get and Set Sunlight Source Property Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_VBNET.htm)
- [Get and Set Sunlight Source Property Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sunlight_Source_Property_Values_Example_CSharp.htm)

## See Also

- `IModelDocExtension.UpdateSunLight`
- `IModelDocExtension.GetSunLightAdvancedPropertyValues`
- `IModelDocExtension.SetSunLightAdvancedPropertyValues`
