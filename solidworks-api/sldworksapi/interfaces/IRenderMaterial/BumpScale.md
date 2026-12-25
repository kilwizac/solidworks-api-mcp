---
type: property
interface: IRenderMaterial
member: BumpScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.BumpScale

Gets or sets the scale for the surface-finish pattern incidence for this appearance.

## Signature

```csharp
System.Double BumpScale {get; set;}
```

## Return Value

Scale

## Remarks

Scale controls the pattern of surface finish elements. A higher scale decreases the pattern incidence, and a lower scale increases the incidence of pattern elements.

Scale if more pronounced for low amplitude values. Radius also affects the pattern incidence for dimpled surface finishes.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
