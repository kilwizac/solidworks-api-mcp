---
type: property
interface: IRenderMaterial
member: SurfaceFinishFileNormalMap
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [file-io, ui]
readonly: false
---

# IRenderMaterial.SurfaceFinishFileNormalMap

Gets or sets whether to map the surface finish file image to the normal.

## Signature

```csharp
System.Boolean SurfaceFinishFileNormalMap {get; set;}
```

## Return Value

True to map the image to the normal, false to not

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_FromFile.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
