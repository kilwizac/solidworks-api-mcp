---
type: property
interface: IDSPBRMaterial
member: SheenRoughness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.SheenRoughness

Gets or sets the roughness of sheen microfacet distribution for this material.

## Signature

```csharp
System.Double SheenRoughness {get; set;}
```

## Return Value

0.0 <= Sheen roughness <= 1.0; 0.5 is the default

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Sheen" in the pop up. Click Next result repeatedly.

- Search for "Sheen roughness in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
