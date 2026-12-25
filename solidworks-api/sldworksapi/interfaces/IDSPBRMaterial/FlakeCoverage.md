---
type: property
interface: IDSPBRMaterial
member: FlakeCoverage
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.FlakeCoverage

Gets or sets the flake coverage of this material.

## Signature

```csharp
System.Double FlakeCoverage {get; set;}
```

## Return Value

0.0 (no flakes) default <= Flake coverage <= 1.0 (only flakes)

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Flake coverage" in the pop up. Click Next result repeatedly.

- Search for "flake coverage in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
