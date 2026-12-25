---
type: method
interface: IModelDocExtension
member: CreateTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateTexture

Creates a texture.

## Signature

```csharp
Texture CreateTexture(System.String MatName, System.Double Scale, System.Double Angle, System.Boolean Blend)
```

## Parameters

- `MatName` (System.String): Name of the texture file
- `Scale` (System.Double): Value by which to adjust the granularity of the texture; value between 0.001 and 1000000.00
- `Angle` (System.Double): Value by which to adjust the rotation of the texture; value between 0.0 and 360.0
- `Blend` (System.Boolean): True to blend the part color with the texture color, false to not

## Return Value

ITexture

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Apply and Remove Texture To and From Model By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture To and From Model By Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture To and From Model By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VB.htm)
- [Change Texture on Face in Specified Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VB.htm)
- [Change Texture on Face in Specified Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_VBNET.htm)
- [Change Texture on Face in Specified Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Texture_on_Face_in_Specified_Configuration_Example_CSharp.htm)

## See Also

- `IModelDocExtension.RemoveTexture2`
- `IModelDocExtension.SetTexture`
- `IModelDocExtension.GetTexture`
- `IModelDocExtension.RemoveTextureByDisplayState`
- `IModelDocExtension.SetTextureByDisplayState`
