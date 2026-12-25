---
type: method
interface: IModelDoc2
member: GetAmbientLightProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetAmbientLightProperties

Gets the ambient light properties for this model document.

## Signature

```csharp
System.Boolean GetAmbientLightProperties(System.String Name, ref System.Double Ambient, ref System.Double Diffuse, ref System.Double Specular, ref System.Int32 Colour, ref System.Boolean Enabled, ref System.Boolean Fixed)
```

## Parameters

- `Name` (System.String): Light name
- `Ambient` (System.Double): Light source ambient value
- `Diffuse` (System.Double): Light source diffuse value
- `Specular` (System.Double): Light source specular value
- `Colour` (System.Int32): COLORREF color value
- `Enabled` (System.Boolean): True if a light is enabled, false if not
- `Fixed` (System.Boolean): True if a light is fixed, false if not

## Return Value

True if light properties determined without a problem, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetAmbientLightProperties`
- `IModelDoc2.GetDirectionLightProperties`
- `IModelDoc2.GetPointLightProperties`
- `IModelDoc2.GetSpotlightProperties`
- `IModelDoc2.SetDirectionLightProperties`
- `IModelDoc2.SetPointLightProperties`
- `IModelDoc2.SetSpotlightProperties`
