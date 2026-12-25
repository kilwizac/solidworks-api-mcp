---
type: property
interface: IRenderMaterial
member: KnurlHeightCap
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.KnurlHeightCap

Gets or sets the maximum knurl height of this appearance.

## Signature

```csharp
System.Double KnurlHeightCap {get; set;}
```

## Return Value

Knurl height cap

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_Knurled.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
