---
type: property
interface: IDSPBRMaterial
member: Specular
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.Specular

Gets or sets the intensity of the light surface for illuminating the appearance.

## Signature

```csharp
System.Double Specular {get; set;}
```

## Return Value

0.0 <= Specular value <= 1.0 (default)

## Remarks

This property depends on the position of the light source and the position of the viewer. Increasing specular makes the material appear shinier.

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Specular" in the pop up. Click Next result repeatedly.

- Search for "Specular in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
