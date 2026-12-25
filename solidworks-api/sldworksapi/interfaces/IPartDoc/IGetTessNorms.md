---
type: method
interface: IPartDoc
member: IGetTessNorms
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.IGetTessNorms

Gets the normal vector for each of the triangles, which make up the shaded picture tessellation.

## Signature

```csharp
System.Single IGetTessNorms()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of floats (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The total size of the data is:

[ 9 x sizeof(float) x (number of triangles) ].

The format of the returned data is:
- float x, y, z first point's unit normal
- float x, y, z second point's unit normal
- float x, y, z third point's unit normal

for the set of triangles for the part.

## See Also

- `IPartDoc.GetTessNorms`
- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripEdges`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.GetTessTriStrips`
- `IPartDoc.GetTessTriStripSize`
- `IPartDoc.IGetTessTriangles`
- `IPartDoc.IGetTessTriStripEdges`
- `IPartDoc.IGetTessTriStripEdgeSize`
- `IPartDoc.IGetTessTriStripNorms`
- `IPartDoc.IGetTessTriStrips`
- `ITessellation`
