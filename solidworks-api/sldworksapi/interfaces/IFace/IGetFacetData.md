---
type: method
interface: IFace
member: IGetFacetData
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [geometry]
---

# IFace.IGetFacetData

Obsolete. Superseded by IFace2::IGetTessNorms, IFace2::IGetTessTextures, IFace2::GetTessTriangleCount, IFace2::IGetTriangles, IFace2::IGetTessTriStripEdges, IFace2::IGetTessTriStrips, and IFace2::GetTessTriStripSize.

## Signature

```csharp
void IGetFacetData(System.Int32 FacetMesh, ref System.Int32 NFacets, ref System.Int32 NStrips, System.IntPtr StripVertexNums, System.IntPtr VertexCoords, System.IntPtr NormalCoords)
```

## Parameters

- `FacetMesh` (System.Int32)
- `NFacets` (System.Int32)
- `NStrips` (System.Int32)
- `StripVertexNums` (System.IntPtr)
- `VertexCoords` (System.IntPtr)
- `NormalCoords` (System.IntPtr)
