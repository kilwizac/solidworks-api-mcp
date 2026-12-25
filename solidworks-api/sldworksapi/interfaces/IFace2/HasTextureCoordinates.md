---
type: method
interface: IFace2
member: HasTextureCoordinates
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [documents, geometry]
---

# IFace2.HasTextureCoordinates

Gets whether this face has texture coordinates.

## Signature

```csharp
System.Boolean HasTextureCoordinates()
```

## Return Value

True if texture coordinates exist, false if not

## Remarks

Call this method before calling IFace2::GetTessTriStripTextures.

Texture coordinates are generated only when mapping type is set to surface.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 23.0

## See Also

- `IFace2.GetTessTextures`
- `IFace2.GetTexture`
- `IFace2.RemoveTexture2`
- `IFace2.RemoveTextureByDisplayState`
- `IFace2.SetTexture`
- `IFace2.SetTextureByDisplayState`
- `IFace2.GetSurface`
