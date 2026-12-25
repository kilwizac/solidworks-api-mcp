---
type: property
interface: IDSPBRMaterial
member: ClearcoatRoughness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.ClearcoatRoughness

Gets or sets the roughness of clearcoat's microfacet distribution in this material.

## Signature

```csharp
System.Double ClearcoatRoughness {get; set;}
```

## Return Value

0.0 (default) <= Clear coat roughness value <= 1.0

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Clearcoat" in the pop up. Click Next result repeatedly.

- Search for "clearcoat roughness" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
