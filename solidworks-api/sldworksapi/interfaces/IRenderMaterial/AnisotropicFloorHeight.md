---
type: property
interface: IRenderMaterial
member: AnisotropicFloorHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.AnisotropicFloorHeight

Gets or sets the anisotropic floor height for illuminating this appearance.

## Signature

```csharp
System.Double AnisotropicFloorHeight {get; set;}
```

## Return Value

Anisotropic floor height

## Remarks

Anisotropic reflection is modeled by laying (virtual) cylinders along the surface. This property controls the height difference between neighboring cylinders. For a stronger anisotropic effect, decease the floor height.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
