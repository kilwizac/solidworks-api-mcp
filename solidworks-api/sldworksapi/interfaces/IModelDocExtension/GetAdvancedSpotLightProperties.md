---
type: method
interface: IModelDocExtension
member: GetAdvancedSpotLightProperties
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetAdvancedSpotLightProperties

Gets the attenuation-related, advanced properties for the specified SOLIDWORKS spot light in this model.

## Signature

```csharp
void GetAdvancedSpotLightProperties(System.String Name, out System.Double Exponent, out System.Double AttenuationConst, out System.Double AttenuationLinear, out System.Double AttenuationQuad)
```

## Parameters

- `Name` (System.String): SOLIDWORKS light source name
- `Exponent` (System.Double): Attenuation exponent
- `AttenuationConst` (System.Double): Constant attenuation factor
- `AttenuationLinear` (System.Double): Linear attenuation factor
- `AttenuationQuad` (System.Double): Quadratic attenuation factor

## Remarks

See the SOLIDWORKS Help for more information about the advanced properties of spot lights.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Advanced Properties of Spot Light (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Advanced_Properties_of_Spot_Light_Example_VB.htm)
