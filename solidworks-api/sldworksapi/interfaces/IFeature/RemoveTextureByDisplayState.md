---
type: method
interface: IFeature
member: RemoveTextureByDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeature.RemoveTextureByDisplayState

Removes texture from this feature in the specified display state.

## Signature

```csharp
System.Boolean RemoveTextureByDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Display state name

## Return Value

True to remove texture from the feature, false to not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IFeature.SetTextureByDisplayState`
- `IFeature.SetTexture`
- `IFeature.RemoveTexture`
- `IFeature.GetTexture`
- `IModelDocExtension.CreateTexture`
