---
type: property
interface: IRenderMaterial
member: FixedAspectRatio
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.FixedAspectRatio

Gets or sets whether the aspect ratio is fixed for mapping this appearance texture.

## Signature

```csharp
System.Boolean FixedAspectRatio {get; set;}
```

## Return Value

True if the aspect ratio is fixed, false if not

## Remarks

When FixedAspect is true, then the image is uniformly scaled when either the height or width is changed.

Use this property when changing the height or width of an appearance texture and wanting it uniformly scaled.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Surface-finish Image Path and File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_CSharp.htm)
- [Get Surface-finish Image Path and File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VBNET.htm)
- [Get Surface-finish Image Path and File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VB.htm)
