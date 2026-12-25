---
type: method
interface: IModelDocExtension
member: SetAdvancedSpotLightProperties
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.SetAdvancedSpotLightProperties

Sets the attenuation-related, advanced properties for the specified SOLIDWORKS spot light in this model.

## Signature

```csharp
void SetAdvancedSpotLightProperties(System.String Name, System.Double Exponent, System.Double AttenuationConst, System.Double AttenuationLinear, System.Double AttenuationQuad)
```

## Parameters

- `Name` (System.String): SOLIDWORKS light source name
- `Exponent` (System.Double): Attenuation exponent
- `AttenuationConst` (System.Double): Constant attenuation factor
- `AttenuationLinear` (System.Double): Linear attenuation factor
- `AttenuationQuad` (System.Double): Quadratic attenuation factor

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
