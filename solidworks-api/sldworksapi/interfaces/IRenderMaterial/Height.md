---
type: property
interface: IRenderMaterial
member: Height
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.Height

Gets or sets the height for mapping this appearance texture.

## Signature

```csharp
System.Double Height {get; set;}
```

## Return Value

Height

## Remarks

Call IRenderMaterial::Width to set the width of the appearance texture. If IRenderMaterial::FixedAspectRatio is true, then the image is uniformly scaled when either the width or height is changed.

To have the height and width of the appearance texture automatically stretch to fit a selected entity, call IRenderMaterial::FitHeight and IRenderMaterial::FitWidth.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Surface-finish Image Path and File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_CSharp.htm)
- [Get Surface-finish Image Path and File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VBNET.htm)
- [Get Surface-finish Image Path and File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VB.htm)
