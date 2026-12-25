---
type: method
interface: IModelDocExtension
member: RemoveTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [core, ui]
---

# IModelDocExtension.RemoveTextureByDisplayState

Removes the texture applied to this model in the specified display state.

## Signature

```csharp
System.Boolean RemoveTextureByDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Name of display state

## Return Value

True if texture removed from model, false if not

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## Examples

- [Apply and Remove Texture To and From Model By Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_CSharp.htm)
- [Apply and Remove Texture To and From Model By Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VBNET.htm)
- [Apply and Remove Texture To and From Model By Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Model_Display_State_Example_VB.htm)

## See Also

- `IModelDocExtension.GetTexture`
- `IModelDocExtension.RemoveTexture2`
- `IModelDocExtension.SetTexture`
- `IModelDocExtension.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
