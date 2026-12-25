---
type: method
interface: IFace2
member: GetTessTriStripTextures
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [documents, geometry]
---

# IFace2.GetTessTriStripTextures

Gets the texture coordinate components for each vertex on each triangle strip on this face.

## Signature

```csharp
System.Object GetTessTriStripTextures()
```

## Return Value

Array containing the triangle strip texture coordinate components (see Remarks)

## Remarks

Before calling this method, call IFace2::HasTextureCoordinates.

The format of the returned data is:

DWORD NumStrips

DWORD [] VertexesPerStrip

Double [] TextureCoords

where:
- NumStrips = Number of tri strips on this face
- VertexPerStrip = Array containing the number of vertex points on each tri strip
- TextureCoords = Array from 0 to (VertexPerStrip - 1) containing the U,V texture coordinate components for each vertex on each tri strip

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33

## See Also

- `IPartDoc.GetTessTriStripTextures`
- `IFace2.GetTessNorms`
- `IFace2.GetTessTextures`
- `IFace2.GetTessTriangleCount`
- `IFace2.GetTessTriangles`
- `IFace2.GetTessTriStripEdges`
- `IFace2.GetTessTriStripNorms`
- `IFace2.GetTessTriStrips`
- `IFace2.GetTessTriStripSize`
