---
type: method
interface: IBody2
member: SetTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, geometry]
---

# IBody2.SetTextureByDisplayState

Sets the texture applied to this body in the specified display state.

## Signature

```csharp
System.Boolean SetTextureByDisplayState(System.String DisplayStateName, Texture TextureIn)
```

## Parameters

- `DisplayStateName` (System.String): Display state name
- `TextureIn` (Texture): Texture

## Return Value

True if texture applied to body, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Apply and Remove Texture By Body Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Body_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture By Body Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Body_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture By Body Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Body_Display_State_Example_VB.htm)

## See Also

- `IBody2.RemoveTextureByDisplayState`
- `IBody2.RemoveTexture`
- `IBody2.SetTexture`
- `IBody2.GetTexture`
- `IModelDocExtension.CreateTexture`
