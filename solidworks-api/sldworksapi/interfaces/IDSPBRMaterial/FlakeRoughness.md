---
type: property
interface: IDSPBRMaterial
member: FlakeRoughness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.FlakeRoughness

Gets or sets the roughness of distribution that controls flake orientation in this material.

## Signature

```csharp
System.Double FlakeRoughness {get; set;}
```

## Return Value

0.0 (default) <= Flake roughness <= 1.0

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Flake" in the pop up. Click Next result repeatedly.

- Search for "flake roughness in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
