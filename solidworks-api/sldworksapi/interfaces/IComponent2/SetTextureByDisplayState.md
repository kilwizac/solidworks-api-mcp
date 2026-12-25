---
type: method
interface: IComponent2
member: SetTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [assemblies]
---

# IComponent2.SetTextureByDisplayState

Sets the texture applied to this component in the specified display state.

## Signature

```csharp
System.Boolean SetTextureByDisplayState(System.String DisplayStateName, Texture TextureIn)
```

## Parameters

- `DisplayStateName` (System.String): Display state name
- `TextureIn` (Texture): Texture

## Return Value

True if texture is applied to the component, false if not

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## Examples

- [Apply and Remove Texture To and From Component By Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Component_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture To and From Component By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Component_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture To and From Component By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Component_Display_State_Example_VB.htm)

## See Also

- `IComponent2.RemoveTextureByDisplayState`
- `IComponent2.RemoveTexture`
- `IComponent2.SetTexture`
- `IComponent2.GetTexture`
- `IModelDocExtension.CreateTexture`
