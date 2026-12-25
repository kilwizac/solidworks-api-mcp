---
type: property
interface: IDSPBRMaterial
member: SubsurfaceAnisotropy
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.SubsurfaceAnisotropy

Gets or sets the subsurface scattering anisotropy value for this material.

## Signature

```csharp
System.Double SubsurfaceAnisotropy {get; set;}
```

## Return Value

- 1.0 (backward scattering) <= Subsurface scattering anisotropy value <= 1.0 (forward scattering)

## Remarks

The default value of this property is 0.0 for isotropic scattering.

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Subsurface anisotropy" in the pop up. Click Next result repeatedly.

- Search for "Subsurface scattering anisotropy in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
