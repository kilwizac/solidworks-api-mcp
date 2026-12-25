---
type: method
interface: IFace2
member: IGetTessTriStrips
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTessTriStrips

Gets the vertices that make up the shaded picture tessellation for this face.

## Signature

```csharp
System.Single IGetTessTriStrips(System.Boolean NoConversion)
```

## Parameters

- `NoConversion` (System.Boolean): True prohibits conversion to user units from system units, false does not

## Return Value

- in-process, unmanaged C++: Pointer to an array of floats (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

These triangles are intended for graphics display purposes and do not represent a tessellation that can be used, for example, by a machining application. If you need the level of accuracy associated with a machining product, traverse the body faces and extract the topology and geometry data to create your own faceting.

This method returns an array of float values in the form of:

[NumStrips,

VertexPerStrip1, VertexPerStrip2,..., VertexPerStripN,

VertexPoints1[VertexPerStrip1 elements]*3,

VertexPoints2[VertexPerStrip2 elements]*3,...,

VertexPointsN[VertexPerStripN elements]*3]

where:

NumStrips = number of triangle strips on a particular face.

VertexPerStripN = number of vertex points for the Nth triangle strip.

VertexPointsN = a sub-array of vertices consisting of three float values representing the x,y,z coordinate of the vertex; the sub-array's length is defined by the VertexPerStripN element in the array.

Because the values NumStrips and the elements of VertexPerStrip are long values packed into single values, you must unpack them before using them.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetTessNorms`
- `IFace2.IGetTessTextures`
- `IFace2.IGetTessTriangles`
- `IFace2.IGetTessTriStripEdges`
- `IFace2.IGetTessTriStripEdgeSize`
- `IFace2.IGetTessTriStripNorms`
- `IFace2.GetTessNorms`
- `IFace2.GetTessTextures`
- `IFace2.GetTessTriangleCount`
- `IFace2.GetTessTriangles`
- `IFace2.GetTessTriStripEdges`
- `IFace2.GetTessTriStripNorms`
- `IFace2.GetTessTriStrips`
- `IFace2.GetTessTriStripSize`
