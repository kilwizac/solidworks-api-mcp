---
type: method
interface: IFace2
member: RemoveTexture
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [documents, geometry]
---

# IFace2.RemoveTexture

Obsolete. Superseded by IFace2::RemoveTexture2.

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

- `IFace2.GetTexture`
- `IFace2.SetTexture`
- `IFace2.RemoveTextureByDisplayState`
- `IFace2.SetTextureByDisplayState`
- `IModelDocExtension.CreateTexture`
