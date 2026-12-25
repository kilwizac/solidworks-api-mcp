---
type: method
interface: IFace2
member: GetTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
---

# IFace2.GetTexture

Gets the texture applied to this face in the specified configuration.

## Signature

```csharp
Texture GetTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

| If texture is... | Then retval is... |
|---|---|
| Applied to this face in Config_name | Pointer to ITexture object |
| Not present | Null |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Change Texture on Face in Specified Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VB.htm)
- [Change Texture on Face in Specified Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VBNET.htm)
- [Change Texture on Face in Specified Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_CSharp.htm)

## See Also

- `IBody2.RemoveTexture`
- `IBody2.SetTexture`
- `IFace2.SetTextureByDisplayState`
- `IFace2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
- `IFace2.HasTextureCoordinates`
