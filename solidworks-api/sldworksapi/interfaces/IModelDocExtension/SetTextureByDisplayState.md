---
type: method
interface: IModelDocExtension
member: SetTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [core, ui]
---

# IModelDocExtension.SetTextureByDisplayState

Sets the texture applied to this model in the specified display state.

## Signature

```csharp
System.Boolean SetTextureByDisplayState(System.String DisplayStateName, Texture TextureIn)
```

## Parameters

- `DisplayStateName` (System.String): Name of display state
- `TextureIn` (Texture): Texture

## Return Value

True if texture is set on the model, false if not

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## Examples

- [Apply and Remove Texture To and From Model by Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_CSharp.htm)
- [Apply and Removed Texture To and From Model By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture To and From Model By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VB.htm)

## See Also

- `IModelDocExtension.SetTexture`
- `IModelDocExtension.RemoveTextureByDisplayState`
- `IModelDocExtension.RemoveTexture2`
- `IModelDocExtension.GetTexture`
- `IModelDocExtension.CreateTexture`
