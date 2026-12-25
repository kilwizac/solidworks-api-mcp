---
type: method
interface: IFace2
member: SetTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
---

# IFace2.SetTexture

Applies texture to this face in the specified configuration.

## Signature

```csharp
System.Boolean SetTexture(System.String Config_name, Texture TextureIn)
```

## Parameters

- `Config_name` (System.String): Name of configuration
- `TextureIn` (Texture): ITexture

## Return Value

True if texture is applied, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Change Texture on Face in Specified Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VB.htm)
- [Change Texture on Face in Specified Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VBNET.htm)
- [Change Texture on Face in Specified Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_CSharp.htm)

## See Also

- `IFace2.GetTexture`
- `IFace2.RemoveTexture`
- `IModelDocExtension.CreateTexture`
- `IFace2.SetTextureByDisplayState`
- `IFace2.RemoveTextureByDisplayState`
- `IFace2.HasTextureCoordinates`
