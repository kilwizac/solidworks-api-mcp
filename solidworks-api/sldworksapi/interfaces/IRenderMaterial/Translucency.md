---
type: property
interface: IRenderMaterial
member: Translucency
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.Translucency

Gets or sets the degree to which the material is able to filter and diffuse light for illuminating the appearance.

## Signature

```csharp
System.Double Translucency {get; set;}
```

## Return Value

Degree to which the material is able to filter and diffuse light

## Remarks

Increasing Translucency gives the material more backlighting.

A light must be behind the model relative to the position of the viewer.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
