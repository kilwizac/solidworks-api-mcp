---
type: property
interface: IDSPBRMaterial
member: AnisotropyRotation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.AnisotropyRotation

Gets or sets the anisotropy rotation angle (counter-clockwise rotation of the tangent space around local normal).

## Signature

```csharp
System.Double AnisotropyRotation {get; set;}
```

## Return Value

0.0 (0 degrees) default <= Anisotropy rotation value <= 1.0 (360 degrees)

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Anisotropy rotation" in the pop up. Click Next result repeatedly.

- Search for "Anisotropy rotation values of materials" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
