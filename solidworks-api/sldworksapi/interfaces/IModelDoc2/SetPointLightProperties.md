---
type: method
interface: IModelDoc2
member: SetPointLightProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetPointLightProperties

Sets point light properties.

## Signature

```csharp
System.Boolean SetPointLightProperties(System.String Name, System.Double Ambient, System.Double Diffuse, System.Double Specular, System.Int32 Colour, System.Boolean Enabled, System.Boolean Fixed, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Name` (System.String): Light name to modify
- `Ambient` (System.Double): Light source ambient value
- `Diffuse` (System.Double): Light source specular value
- `Specular` (System.Double): Light source specular value
- `Colour` (System.Int32): COLORREF color value
- `Enabled` (System.Boolean): True to enable light, false to not
- `Fixed` (System.Boolean): True to fix light, false to not
- `X` (System.Double): x location of the point light
- `Y` (System.Double): y location of the point light
- `Z` (System.Double): z location of the point light

## Return Value

True if the light properties change, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetAmbientLightProperties`
- `IModelDoc2.GetDirectionLightProperties`
- `IModelDoc2.GetPointLightProperties`
- `IModelDoc2.GetSpotlightProperties`
- `IModelDoc2.SetAmbientLightProperties`
- `IModelDoc2.SetDirectionLightProperties`
- `IModelDoc2.SetSpotlightProperties`
