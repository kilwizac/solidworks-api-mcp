---
type: method
interface: IComponent2
member: RemoveTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# IComponent2.RemoveTexture

Removes the texture from this component in the specified configuration.

## Signature

```csharp
System.Boolean RemoveTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

True if texture is removed, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IComponent2.GetTexture`
- `IComponent2.SetTexture`
- `IComponent2.RemoveTextureByDisplayState`
- `IComponent2.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
