---
type: method
interface: IFace2
member: SetTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, geometry]
---

# IFace2.SetTextureByDisplayState

Applies texture to this face in the specified display state.

## Signature

```csharp
System.Boolean SetTextureByDisplayState(System.String DisplayStateName, Texture TextureIn)
```

## Parameters

- `DisplayStateName` (System.String): Display state name
- `TextureIn` (Texture): Texture

## Return Value

True if texture applied to face, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Apply and Remove Texture By Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_VB.htm)

## See Also

- `IFace2.RemoveTextureByDisplayState`
- `IFace2.RemoveTexture`
- `IFace2.SetTexture`
- `IModelDocExtension.CreateTexture`
- `IFace2.GetTexture`
- `IFace2.HasTextureCoordinates`
