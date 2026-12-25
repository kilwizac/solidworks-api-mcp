---
type: property
interface: IRenderMaterial
member: BumpRoughHigh
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.BumpRoughHigh

Gets or sets the high threshold of the surface finish for this appearance.

## Signature

```csharp
System.Double BumpRoughHigh {get; set;}
```

## Return Value

High threshold

## Remarks

The high threshold is an absolute distance from the neutral surface (amplitude = 0). The high threshold extends further away from the neutral surface than the low threshold.

For positive amplitude, the high threshold flattens the peaks of the surface finish. For negative amplitude, the high threshold flattens the valleys of the surface finish.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
