---
type: method
interface: IBody2
member: RemoveTexture
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
---

# IBody2.RemoveTexture

Removes the texture applied to this body in the specified configuration.

## Signature

```csharp
System.Boolean RemoveTexture(System.String Config_name)
```

## Parameters

- `Config_name` (System.String): Name of the configuration

## Return Value

True if texture is removed, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `IBody2.SetTexture`
- `IBody2.GetTexture`
- `IBody2.SetTextureByDisplayState`
- `IBody2.RemoveTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
