---
type: method
interface: IFace2
member: IGetFacetData
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents, geometry]
---

# IFace2.IGetFacetData

Obsolete. Superseded by IFace2::GetTessNorms, IFace2::IGetTessNorms, IFace2::GetTessTextures, IFace2::IGetTessTextures, IFace2::GetTessTriangleCount, IFace2::GetTessTriangles, IFace2::IGetTessTriangles, IFace2::GetTessTriStripEdges, IFace2::IGetTessTriStripEdges, IFace::GetTessTriStripNorms, IFace2::IGetTessTriStripNorms, IFace2::GetTessTriStrips, and IFace2::IGetTessTriStrips.

## Signature

```csharp
void IGetFacetData(System.Int32 FacetMesh, ref System.Int32 NFacets, ref System.Int32 NStrips, ref System.Int32 StripVertexNums, ref System.Single VertexCoords, ref System.Single NormalCoords)
```

## Parameters

- `FacetMesh` (System.Int32)
- `NFacets` (System.Int32)
- `NStrips` (System.Int32)
- `StripVertexNums` (System.Int32)
- `VertexCoords` (System.Single)
- `NormalCoords` (System.Single)
