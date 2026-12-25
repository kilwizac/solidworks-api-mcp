---
type: method
interface: IFeature
member: GetTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeature.GetTexture

Gets the texture applied to this feature in the specified configuration.

## Signature

```csharp
Texture GetTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

| If texture is... | Then retval is... |
|---|---|
| Applied to this feature in Cofig_name | Pointer to ITexture object |
| Not present | NULL |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFeature.RemoveTexture`
- `IFeature.SetTexture`
- `IFeature.RemoveTextureByDisplayState`
- `IFeature.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
