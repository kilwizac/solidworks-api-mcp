---
type: property
interface: IDSPBRMaterial
member: AttenuationDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.AttenuationDistance

Gets or sets the distance of attenuation in this material.

## Signature

```csharp
System.Double AttenuationDistance {get; set;}
```

## Return Value

0.0 <= Distance of attenuation < 500000.0 (default)

## Remarks

If this property is 0.0, the surface is opaque.

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Attenuation distance" in the pop up. Click Next result repeatedly.

- Search for "attenuation distance" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
