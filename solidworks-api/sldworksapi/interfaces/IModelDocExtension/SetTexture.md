---
type: method
interface: IModelDocExtension
member: SetTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.SetTexture

Applies texture to the specified configuration.

## Signature

```csharp
System.Boolean SetTexture(System.String Config_name, Texture TextureIn)
```

## Parameters

- `Config_name` (System.String): Name of configuration
- `TextureIn` (Texture): Texture

## Return Value

True if texture is applied, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.CreateTexture`
- `IModelDocExtension.GetTexture`
- `IModelDocExtension.RemoveTexture2`
- `IModelDocExtension.RemoveTextureByDisplayState`
- `IModelDocExtension.SetTextureByDisplayState`
