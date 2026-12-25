---
type: method
interface: IModelDoc2
member: SetDirectionLightProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetDirectionLightProperties

Sets direction light properties.

## Signature

```csharp
System.Boolean SetDirectionLightProperties(System.String Name, System.Double Ambient, System.Double Diffuse, System.Double Specular, System.Int32 Colour, System.Boolean Enabled, System.Boolean Fixed, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Name` (System.String): Light name to modify
- `Ambient` (System.Double): Light source ambient value
- `Diffuse` (System.Double): Light source diffuse value
- `Specular` (System.Double): Light source specular value
- `Colour` (System.Int32): COLORREF color value
- `Enabled` (System.Boolean): True to enable the light, false to not
- `Fixed` (System.Boolean): True to fix the light, false to not
- `X` (System.Double): x component of the light direction ve
- `Y` (System.Double): y component of the light direction vector
- `Z` (System.Double): z component of the light direction vector

## Return Value

True if light properties change successfully, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ILightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDoc2.GetDirectionLightProperties`
