---
type: method
interface: IFace2
member: IImprintCurve
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents, geometry]
---

# IFace2.IImprintCurve

Imprints a curve on the selected face.

## Signature

```csharp
void IImprintCurve(Curve Curve, System.Int32 NewEdgeCount, out Edge NewEdges, System.Int32 NewFaceCount, out Face2 NewFaces)
```

## Parameters

- `Curve` (Curve): Pointer to the curve to imprint on the face
- `NewEdgeCount` (System.Int32): Number of new edges to create
- `NewEdges` (Edge): Array of new edges created by the imprinted curve of size NewEdgeCount
- `NewFaceCount` (System.Int32): Number of new faces to create
- `NewFaces` (Face2): Array of new faces created by the imprinted curve of size NewFaceCount

## Remarks

Before calling this method, call IFace2::ImprintCurveCount to get the size of the arrays.

The specified curve must lie on the face.

To imprint a curve on a new face of a temporary body, create a copy of the original curve and imprint the copy of the curve on the new face.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IFace2.ImprintCurve`
