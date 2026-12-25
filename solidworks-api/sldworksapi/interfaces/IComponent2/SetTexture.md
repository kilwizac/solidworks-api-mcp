---
type: method
interface: IComponent2
member: SetTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# IComponent2.SetTexture

Applies texture to this component in the specified configuration.

## Signature

```csharp
System.Boolean SetTexture(System.String Config_name, Texture TextureIn)
```

## Parameters

- `Config_name` (System.String): Name of configuration
- `TextureIn` (Texture): Pointer to the ITexture object

## Return Value

True if texture is applied, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IComponent2.GetTexture`
- `IComponent2.RemoveTexture`
- `IComponent2.SetTextureByDisplayState`
- `IComponent2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
