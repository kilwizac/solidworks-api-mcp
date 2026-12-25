---
type: property
interface: IRenderMaterial
member: CustomHoleMeshFile
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [file-io, ui]
readonly: false
---

# IRenderMaterial.CustomHoleMeshFile

Gets or sets the custom hole mesh file.

## Signature

```csharp
System.String CustomHoleMeshFile {get; set;}
```

## Return Value

Path to custom hole mesh file

## Remarks

This property is valid only if IRenderMaterial::SurfaceFinishShaderType is set to swAppearanceSurfaceFinishShaderTypes_e.swAppearanceSurfaceFinishShaderType_CustomHoleMesh.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
