---
type: method
interface: IPartDoc
member: GetTessNorms
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.GetTessNorms

Gets the normal vector for each of the triangles, which make up the shaded picture tessellation.

## Signature

```csharp
System.Object GetTessNorms()
```

## Return Value

Array of floats (see Remarks)

## Remarks

The total size of the data is:

[ 9 x sizeof(float) x (number of triangles) ].

The format of the returned data is:
- float x, y, z first point's unit normal
- float x, y, z second point's unit normal
- float x, y, z third point's unit normal

for the set of triangles for the part.

## See Also

- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripEdges`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.GetTessTriStripSize`
- `IPartDoc.IGetTessNorms`
- `IPartDoc.IGetTessTriangles`
- `IPartDoc.IGetTessTriStripEdges`
- `IPartDoc.IGetTessTriStripEdgeSize`
- `IPartDoc.IGetTessTriStripNorms`
- `IPartDoc.IGetTessTriStrips`
- `ITessellation`
- `IPartDoc.GetTessTriStripTextures`
