---
type: method
interface: IFeature
member: RemoveTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeature.RemoveTexture

Removes texture from this feature in either all of the configurations or only the specified configuration.

## Signature

```csharp
System.Boolean RemoveTexture(System.Boolean BAllConfig, System.String Config_name)
```

## Parameters

- `BAllConfig` (System.Boolean): True to remove texture from this feature in all configurations, false to remove texture from this feature in the configuration specified in Config_name only
- `Config_name` (System.String): Name of configuration

## Return Value

True if texture is removed, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFeature.SetTexture`
- `IFeature.GetTexture`
- `IFeature.RemoveTextureByDisplayState`
- `IFeature.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
