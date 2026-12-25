---
type: property
interface: IDSPBRMaterial
member: Displacement
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.Displacement

Gets or sets the displacement in the direction of the surface normal to add details to the geomtry of this material.

## Signature

```csharp
System.Double Displacement {get; set;}
```

## Return Value

0.0 (default) < Displacement value (mm) < 500000.0

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Displacement" in the pop up. Click Next result repeatedly.

- Search for "displacement texture map" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
