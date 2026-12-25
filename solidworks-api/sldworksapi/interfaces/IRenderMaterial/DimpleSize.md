---
type: property
interface: IRenderMaterial
member: DimpleSize
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.DimpleSize

Gets or sets the dimple size.

## Signature

```csharp
System.Double DimpleSize {get; set;}
```

## Return Value

Dimple size

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_Dimpled.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
