---
type: method
interface: IPartDoc
member: IGetTessTriStripNorms
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.IGetTessTriStripNorms

Gets the normal vector for each of the triangles, which make up the shaded picture tessellation for this part.

## Signature

```csharp
System.Single IGetTessTriStripNorms()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array containing the tristrip normals (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The format of the returned data is:

DWORD FaceCount

DWORD StripCount

DWORD (VertexCount) x 3

DWORD NumStrips

DWORD [VertexPerStrip] = array from 0 to (Numstrips-1).

Float [Normals ] = array of X,Y,Z normal components for each strip from 0 to (VertexPerStrip-1).

where

FaceCount = Number of faces on the body.

StripCount = Total number of strips on the body.

VertexCount x 3 = Total number of vertices. Multiplied by 3 to cover X, Y, and Z.

NumStrips = Number of strips on a particular face.

VertexPerStrip = Array containing the number of vertex points on particular face strip.

NormalComp = Array of X,Y,Z normal components for each vertex on the particular face strip.

## See Also

- `IPartDoc.GetTessNorms`
- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripEdges`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.GetTessTriStrips`
- `IPartDoc.GetTessTriStripSize`
- `IPartDoc.IGetTessNorms`
- `IPartDoc.IGetTessTriangles`
- `IPartDoc.IGetTessTriStripEdges`
- `IPartDoc.IGetTessTriStripEdgeSize`
- `IPartDoc.IGetTessTriStrips`
- `ITessellation`
