---
type: method
interface: IFace2
member: GetTessTriStripSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetTessTriStripSize

Gets the array size required for IFace2::GetTessTriStrips and IFace2::IGetTessTriStrips.

## Signature

```csharp
System.Int32 GetTessTriStripSize()
```

## Return Value

Array size

## Remarks

The return value from this method is the number of floats returned from IFace2::GetTessTriStrips and IFace2::IGEtTessTriStrips. That number is (1 + NumStrips + 3 * VertexCount).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetTessNorms`
- `IFace2.GetTessTextures`
- `IFace2.GetTessTriangleCount`
- `IFace2.GetTessTriangles`
- `IFace2.GetTessTriStripEdges`
- `IFace2.GetTessTriStripNorms`
- `IFace2.IGetTessNorms`
- `IFace2.IGetTessTextures`
- `IFace2.IGetTessTriangles`
- `IFace2.IGetTessTriStripEdges`
- `IFace2.IGetTessTriStripEdgeSize`
- `IFace2.IGetTessTriStripNorms`
