---
type: method
interface: IFace2
member: IGetTessTriStripEdgeSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTessTriStripEdgeSize

Gets the size of the array returned by IFace2::GetTessTriStripEdges and IFace2::IGetTessTriStripEdges.

## Signature

```csharp
System.Int32 IGetTessTriStripEdgeSize()
```

## Return Value

Size of the array

## Remarks

The return value from this method is the number of longs returned from IFace2::GetTessTriStripEdges and IFace2::IGetTessTriStripEdges, which is (1 + NumStrips + EdgeCount).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetTessNorms`
- `IFace2.IGetTessTextures`
- `IFace2.IGetTessTriangles`
- `IFace2.IGetTessTriStripNorms`
- `IFace2.IGetTessTriStrips`
- `IFace2.GetTessNorms`
- `IFace2.GetTessTextures`
- `IFace2.GetTessTriangleCount`
- `IFace2.GetTessTriangles`
- `IFace2.GetTessTriStripNorms`
- `IFace2.GetTessTriStrips`
- `IFace2.GetTessTriStripSize`
