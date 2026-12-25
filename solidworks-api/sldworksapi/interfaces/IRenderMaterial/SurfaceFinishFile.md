---
type: property
interface: IRenderMaterial
member: SurfaceFinishFile
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [file-io, ui]
readonly: false
---

# IRenderMaterial.SurfaceFinishFile

Gets or sets the path and file name of the pattern based on an image file for the surface finish of this appearance.

## Signature

```csharp
System.String SurfaceFinishFile {get; set;}
```

## Return Value

Path to an image file for the surface finish

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_FromFile.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
