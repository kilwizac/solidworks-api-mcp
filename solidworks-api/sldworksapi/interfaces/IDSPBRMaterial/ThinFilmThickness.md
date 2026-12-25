---
type: property
interface: IDSPBRMaterial
member: ThinFilmThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.ThinFilmThickness

Gets or sets the thin film layer thickness for this material.

## Signature

```csharp
System.Double ThinFilmThickness {get; set;}
```

## Return Value

0.0 <= Thin film layer thickness in microns <= 1.0; 0.4 is the default

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Thickness of the thin-film layer" in the pop up. Click Next result repeatedly.

- Search for "Thin films" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
