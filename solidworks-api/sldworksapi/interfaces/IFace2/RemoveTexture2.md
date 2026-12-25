---
type: method
interface: IFace2
member: RemoveTexture2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP2
categories: [documents, geometry]
---

# IFace2.RemoveTexture2

Removes the texture applied to this face in the specified configuration.

## Signature

```csharp
System.Boolean RemoveTexture2(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

True if texture is removed, false if not

## Availability

SOLIDWORKS 2013 SP02, Revision Number 21.2

## Examples

- [Apply and Remove Texture (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Configuration_Example_VB.htm)
- [Apply and Remove Texture (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Configuration_Example_VBNET.htm)
- [Apply and Remove Texture (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Apply_and_Remove_Texture_By_Configuration_Example_CSharp.htm)

## See Also

- `IFace2.GetTexture`
- `IFace2.SetTexture`
- `IFace2.SetTextureByDisplayState`
- `IFace2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
- `IModelDocExtension.RemoveTexture2`
- `IFace2.HasTextureCoordinates`
