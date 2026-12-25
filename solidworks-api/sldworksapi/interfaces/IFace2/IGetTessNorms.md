---
type: method
interface: IFace2
member: IGetTessNorms
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTessNorms

Gets the normal vector for each of the triangles that make up the shaded picture tessellation.

## Signature

```csharp
System.Single IGetTessNorms()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of floats (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The data returned by this method takes the following format:
- float x, y, z - First point's unit normal
- float x, y, z - Second point's unit normal
- float x, y, z - Third point's unit normal

where this data repeats itself for the set of triangles on this IFace2.

The total size of the data is [ 9 x sizeof(float) x (number of triangles) ].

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
- `IFace2.IGetTessTextures`
- `IFace2.IGetTessTriangles`
- `IFace2.IGetTessTriStripEdges`
- `IFace2.IGetTessTriStripEdgeSize`
- `IFace2.IGetTessTriStripNorms`
- `IFace2.IGetTessTriStrips`
