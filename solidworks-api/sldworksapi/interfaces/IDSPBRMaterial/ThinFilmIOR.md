---
type: property
interface: IDSPBRMaterial
member: ThinFilmIOR
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.ThinFilmIOR

Gets or sets the thin film layer index of refraction for this material.

## Signature

```csharp
System.Double ThinFilmIOR {get; set;}
```

## Return Value

1.0 <= Thin film layer index of refraction <= 2.5; 1.3 is the default

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Index of refraction of the thin-film layer" in the pop up. Click Next result repeatedly.
- Search for "Thin film index of refraction" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
