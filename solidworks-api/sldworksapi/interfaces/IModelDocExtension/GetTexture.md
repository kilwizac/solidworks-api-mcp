---
type: method
interface: IModelDocExtension
member: GetTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.GetTexture

Gets the texture applied to the specified configuration.

## Signature

```csharp
Texture GetTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of configuration or NULL if texture is not present

## Return Value

Texture

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Remove Textures from Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Textures_from_Assembly_Components_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateTexture`
- `IModelDocExtension.RemoveTexture2`
- `IModelDocExtension.SetTexture`
- `IModelDocExtension.RemoveTextureByDisplayState`
- `IModelDocExtension.SetTextureByDisplayState`
