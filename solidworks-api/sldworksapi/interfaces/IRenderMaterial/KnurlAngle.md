---
type: property
interface: IRenderMaterial
member: KnurlAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.KnurlAngle

Gets or sets the knurl angle of this appearance.

## Signature

```csharp
System.Double KnurlAngle {get; set;}
```

## Return Value

Knurl angle

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_Knurled.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
