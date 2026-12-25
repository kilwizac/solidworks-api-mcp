---
type: property
interface: IRenderMaterial
member: AnisotropicCylinderDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.AnisotropicCylinderDistance

Gets or sets the anisotropic cylinder distance for illuminating this appearance.

## Signature

```csharp
System.Double AnisotropicCylinderDistance {get; set;}
```

## Return Value

Anisotropic cylinder distance

## Remarks

The anisotropic reflection is modeled by laying (virtual) cylinders along the surface. This property controls the distance between the cylinders. For stronger anisotropic effect, increase the cylinder distance.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
