---
type: method
interface: IFeature
member: SetTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeature.SetTextureByDisplayState

Applies texture to this feature in the specified display state.

## Signature

```csharp
System.Boolean SetTextureByDisplayState(System.String DisplayStateName, Texture TextureIn)
```

## Parameters

- `DisplayStateName` (System.String): Display state name
- `TextureIn` (Texture): Texture

## Return Value

True if the texture is applied to the feature, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IFeature.GetTexture`
- `IFeature.RemoveTexture`
- `IFeature.RemoveTextureByDisplayState`
- `IFeature.SetTexture`
- `IModelDocExtension.CreateTexture`
