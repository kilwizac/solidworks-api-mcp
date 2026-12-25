---
type: method
interface: IFace2
member: IGetTessTriStripNorms
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTessTriStripNorms

Gets the normal vector for each of the triangles that make up the shaded picture tessellation for this face.

## Signature

```csharp
System.Single IGetTessTriStripNorms()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of floats (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The format of the returned data is:

DWORD NumStrips

DWORD [VertexPerStrip]

Float [Normals]

where:

NumStrips = Number of strips on a particular face

VertexPerStrip = Array containing the number of vertex points on each face strip

Normals = Array of X,Y,Z normal components for each vertex on each face strip

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetTessNorms`
- `IFace2.GetTessTextures`
- `IFace2.GetTessTriangleCount`
- `IFace2.GetTessTriangles`
- `IFace2.GetTessTriStripEdges`
- `IFace2.GetTessTriStripNorms`
- `IFace2.GetTessTriStrips`
- `IFace2.GetTessTriStripSize`
- `IFace2.IGetTessNorms`
- `IFace2.IGetTessTextures`
- `IFace2.IGetTessTriangles`
- `IFace2.IGetTessTriStripEdges`
- `IFace2.IGetTessTriStripEdgeSize`
- `IFace2.IGetTessTriStrips`
