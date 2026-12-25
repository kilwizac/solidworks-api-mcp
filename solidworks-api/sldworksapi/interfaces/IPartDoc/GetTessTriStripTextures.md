---
type: method
interface: IPartDoc
member: GetTessTriStripTextures
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetTessTriStripTextures

Gets the texture coordinate components for each vertex on each triangle strip on each face of this part.

## Signature

```csharp
System.Object GetTessTriStripTextures()
```

## Return Value

Array containing the triangle strip texture coordinate components (see Remarks)

## Remarks

The format of the returned data is:

|  | DWORD FaceCount |  |
|---|---|---|
|  | DWORD StripCount |  |
|  | DWORD VertexCount |  |
|  | DWORD FaceStripCount |  |
|  | DWORD [] VertexesPerTriStrip |  |
|  | Double [] TextureCoords |  |

where:

|  | FaceCount: | Number of faces on the body |
|---|---|---|
|  | StripCount: | Total number of tri strips on the body |
|  | VertexCount: | Total number of vertexes (multiplied by 2 for U and V coordinates) |
|  | FaceStripCount: | Number of tri strips on each face |
|  | VertexesPerTriStrip: | Array from 0 to (FaceStripCount - 1) containing the number of vertexes on each face tri strip |
|  | TextureCoords: | Array from 0 to (VertexesPerTriStrip - 1) containing the U,V texture coordinate components for each vertex on each face tri strip |

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33

## See Also

- `IFace2.GetTessTextures`
- `IPartDoc.GetTessNorms`
- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripEdges`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.GetTessTriStrips`
- `IPartDoc.GetTessTriStripSize`
- `IFace2.GetTessTriStripTextures`
