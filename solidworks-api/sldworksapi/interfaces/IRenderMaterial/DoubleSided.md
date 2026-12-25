---
type: property
interface: IRenderMaterial
member: DoubleSided
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.DoubleSided

Gets or sets whether to enable shading from both sides of a surface when rendering a model using a ray-trace rendering engine.

## Signature

```csharp
System.Boolean DoubleSided {get; set;}
```

## Return Value

True to enable shading from both sides, false to not

## Remarks

This method is only available when a ray-trace rendering engine is loaded.

NOTES:
- When this property is disabled, surfaces that do not face the camera seem invisible.
- Double-sided surfaces can cause rendering errors. Use sparingly.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Surface-finish Image Path and File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_CSharp.htm)
- [Get Surface-finish Image Path and File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VBNET.htm)
- [Get Surface-finish Image Path and File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VB.htm)
