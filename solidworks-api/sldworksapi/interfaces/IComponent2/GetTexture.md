---
type: method
interface: IComponent2
member: GetTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# IComponent2.GetTexture

Gets the texture applied to this component in the specified configuration.

## Signature

```csharp
Texture GetTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

| If texture is... | Then retval is... |
|---|---|
| Applied to this component in Config_name | ITexture object |
| Not present | NULL |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IComponent2.RemoveTexture`
- `IComponent2.SetTexture`
- `IComponent2.SetTextureByDisplayState`
- `IComponent2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
- `IComponent2.GetModelTexture`
