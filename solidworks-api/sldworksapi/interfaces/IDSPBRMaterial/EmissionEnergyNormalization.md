---
type: property
interface: IDSPBRMaterial
member: EmissionEnergyNormalization
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.EmissionEnergyNormalization

Gets or sets the emission energy normalization value for this material.

## Signature

```csharp
System.Int32 EmissionEnergyNormalization {get; set;}
```

## Return Value

True (1) to enable emission energy normalization, default false (0) to not

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Normalize emission color" in the pop up. Click Next result repeatedly.
- Search for "Emission energy normalization in materials" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
