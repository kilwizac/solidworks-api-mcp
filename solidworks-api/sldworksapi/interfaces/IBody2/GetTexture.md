---
type: method
interface: IBody2
member: GetTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
---

# IBody2.GetTexture

Gets the texture applied to this body in the specified configuration.

## Signature

```csharp
Texture GetTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

| If texture is... | Then retval is... |
|---|---|
| Applied to this body in Config_name | Pointer to ITexture object |
| Not present | NULL |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `IBody2.RemoveTexture`
- `IBody2.SetTexture`
- `IBody2.RemoveTextureByDisplayState`
- `IBody2.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
