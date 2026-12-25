---
type: interface
interface: ITexture
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ITexture

Use to apply 2D textures to part and assembly documents for a more realistic finish.

## Remarks

To get or set the location of a texture file, use ISldWorks::GetUserPreferenceStringValue or ISldWorks::SetUserPreferenceStringValue and swFileLocationsTextures.

## Examples

- [Change Texture on Face in Specified Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VB.htm)
- [Change Texture on Face in Specified Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VBNET.htm)
- [Change Texture on Face in Specified Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_CSharp.htm)

## Accessors

- `IBody2.GetTexture`
- `IComponent2.GetModelTexture`
- `IComponent2.GetTexture`
- `IFace2.GetTexture`
- `IFeature.GetTexture`
- `IModelDocExtension.CreateTexture`
- `IModelDocExtension.GetTexture`
