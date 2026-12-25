---
type: method
interface: IComponent2
member: GetModelTexture
returns: Texture
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies]
---

# IComponent2.GetModelTexture

Gets the texture applied to this lightweight component in the specified configuration.

## Signature

```csharp
Texture GetModelTexture(System.String ConfigName)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration

## Return Value

ITexture

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Model Textures (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Texture_Example_VB.htm)
- [Get Model Textures (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Texture_Example_VBNET.htm)
- [Get Model Textures (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Texture_Example_CSharp.htm)

## See Also

- `IComponent2.GetTexture`
