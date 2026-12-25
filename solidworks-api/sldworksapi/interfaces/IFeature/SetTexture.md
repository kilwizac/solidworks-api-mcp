---
type: method
interface: IFeature
member: SetTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeature.SetTexture

Applies texture to this feature in either all configurations or only the specified configuration.

## Signature

```csharp
System.Boolean SetTexture(System.Boolean BAllConfig, System.String Config_name, Texture TextureIn)
```

## Parameters

- `BAllConfig` (System.Boolean): True to apply texture to this feature all configurations, false to apply texture to this feature in the configuration specified in config_name only
- `Config_name` (System.String): Name of configuration
- `TextureIn` (Texture): Pointer to the ITexture object

## Return Value

True if texture is applied, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFeature.GetTexture`
- `IFeature.RemoveTexture`
- `IModelDocExtension.CreateTexture`
- `IFeature.SetTextureByDisplayState`
- `IFeature.RemoveTextureByDisplayState`
