---
type: method
interface: IModelDoc2
member: SetAmbientLightProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetAmbientLightProperties

Sets ambient light properties.

## Signature

```csharp
System.Boolean SetAmbientLightProperties(System.String Name, System.Double Ambient, System.Double Diffuse, System.Double Specular, System.Int32 Colour, System.Boolean Enabled, System.Boolean Fixed)
```

## Parameters

- `Name` (System.String): Light name whose settings to modify
- `Ambient` (System.Double): Light source ambient value
- `Diffuse` (System.Double): Light source diffuse value
- `Specular` (System.Double): Light source specular value
- `Colour` (System.Int32): COLORREF color value
- `Enabled` (System.Boolean): True to enable the light, false to not
- `Fixed` (System.Boolean): True to fix light, false to not

## Return Value

True if light properties change successfully, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetAmbientLightProperties`
- `IModelDoc2.GetDirectionLightProperties`
- `IModelDoc2.GetSpotlightProperties`
- `IModelDoc2.GetPointLightProperties`
- `IModelDoc2.SetDirectionLightProperties`
- `IModelDoc2.SetPointLightProperties`
- `IModelDoc2.SetSpotlightProperties`
