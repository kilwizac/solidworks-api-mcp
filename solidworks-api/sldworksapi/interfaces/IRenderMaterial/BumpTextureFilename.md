---
type: property
interface: IRenderMaterial
member: BumpTextureFilename
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [file-io, ui]
readonly: false
---

# IRenderMaterial.BumpTextureFilename

Obsolete. Superseded by IRenderMaterial::SurfaceFinishFile. Gets or sets the path and file name of the pattern based on an image file for the surface finish of this appearance.

## Signature

```csharp
System.String BumpTextureFilename {get; set;}
```

## Return Value

Path and file name of the pattern based on an image file for the surface finish

## Remarks

This property corresponds to selecting From File as the surface finish type on the Surface Finish tab of the Appearances PropertyManager page and browsing to an image.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Surface-finish Image Path and File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_CSharp.htm)
- [Get Surface-finish Image Path and File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VBNET.htm)
- [Get Surface-finish Image Path and File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VB.htm)
