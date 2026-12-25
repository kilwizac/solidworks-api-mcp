---
type: property
interface: IRenderMaterial
member: BumpUseMappingScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.BumpUseMappingScale

Gets or sets whether to use the material's scale and mapping for the surface finish of this appearance.

## Signature

```csharp
System.Boolean BumpUseMappingScale {get; set;}
```

## Return Value

True to use the material's scale and mapping, false to not

## Remarks

If BumpUseMappingScale is set to FALSE, then specify the scale and mapping for this surface finish for this appearance.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
