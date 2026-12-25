---
type: property
interface: IRenderMaterial
member: HoleMeshSize
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.HoleMeshSize

Gets or sets the hole mesh size.

## Signature

```csharp
System.Double HoleMeshSize {get; set;}
```

## Return Value

Hole mesh size

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to:
- swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_DiamondHoleMesh

- or -

- swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_CircularHoleMesh.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
