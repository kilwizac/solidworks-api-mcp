---
type: method
interface: IBody2
member: SetTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
---

# IBody2.SetTexture

Applies texture to this body in the specified configuration.

## Signature

```csharp
System.Boolean SetTexture(System.String Config_name, Texture TextureIn)
```

## Parameters

- `Config_name` (System.String): Name of the configuration
- `TextureIn` (Texture): Pointer to the ITexture object

## Return Value

True if texture is applied, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `IBody2.GetTexture`
- `IBody2.RemoveTexture`
- `IBody2.SetTextureByDisplayState`
- `IBody2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
