---
type: method
interface: IModelDoc2
member: GetSpotlightProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetSpotlightProperties

Gets the spotlight properties.

## Signature

```csharp
System.Boolean GetSpotlightProperties(System.String Name, ref System.Double Ambient, ref System.Double Diffuse, ref System.Double Specular, ref System.Int32 Colour, ref System.Boolean Enabled, ref System.Boolean Fixed, ref System.Double X, ref System.Double Y, ref System.Double Z, ref System.Double Targetx, ref System.Double Targety, ref System.Double Targetz, ref System.Double ConeAngle)
```

## Parameters

- `Name` (System.String): Light name used internally (returned by IModelDoc2::GetLightSourceName)
- `Ambient` (System.Double): Light source ambient value
- `Diffuse` (System.Double): Light source diffuse value
- `Specular` (System.Double): Light source specular value
- `Colour` (System.Int32): COLORREF color value
- `Enabled` (System.Boolean): True if a light is enabled, false if not
- `Fixed` (System.Boolean): True if a light is fixed in screen space, false if it is locked in the model space
- `X` (System.Double): x location of the spot light
- `Y` (System.Double): y location of the spot light
- `Z` (System.Double): location of the spot light target
- `Targetx` (System.Double): x location of the spot light target
- `Targety` (System.Double): y location of the spot light target
- `Targetz` (System.Double): z location of the spot light target
- `ConeAngle` (System.Double): Cone angle through which the beam spreads in degrees

## Return Value

True if light properties determined without a problem, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetPointLightProperties`
- `IModelDoc2.GetAmbientLightProperties`
- `IModelDoc2.GetDirectionLightProperties`
- `IModelDoc2.GetPointLightProperties`
- `IModelDoc2.SetAmbientLightProperties`
- `IModelDoc2.SetDirectionLightProperties`
