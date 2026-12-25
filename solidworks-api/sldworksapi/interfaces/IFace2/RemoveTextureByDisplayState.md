---
type: method
interface: IFace2
member: RemoveTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, geometry]
---

# IFace2.RemoveTextureByDisplayState

Removes the texture applied to this face in the specified display state.

## Signature

```csharp
System.Boolean RemoveTextureByDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Display state name

## Return Value

True if the texture is removed, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Apply and Remove Texture By Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Display_State_Example_VB.htm)

## See Also

- `IFace2.SetTextureByDisplayState`
- `IFace2.SetTexture`
- `IFace2.RemoveTexture`
- `IFace2.GetTexture`
- `IModelDocExtension.CreateTexture`
