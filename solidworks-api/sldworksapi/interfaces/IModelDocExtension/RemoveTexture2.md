---
type: method
interface: IModelDocExtension
member: RemoveTexture2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.RemoveTexture2

Removes the texture from the specified configuration.

## Signature

```csharp
System.Boolean RemoveTexture2(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

True if the texture is removed, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Remove Textures from Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Textures_from_Assembly_Components_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateTexture`
- `IModelDocExtension.SetTexture`
- `IModelDocExtension.GetTexture`
- `IModelDocExtension.SetTextureByDisplayState`
- `IModelDocExtension.RemoveTextureByDisplayState`
- `IFace2.RemoveTexture2`
