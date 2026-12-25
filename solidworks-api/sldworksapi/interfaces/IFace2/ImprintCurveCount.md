---
type: method
interface: IFace2
member: ImprintCurveCount
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents, geometry]
---

# IFace2.ImprintCurveCount

Gets the number of new edges and faces to create when imprinting a curve.

## Signature

```csharp
void ImprintCurveCount(Curve Curve, out System.Int32 NewEdgeCount, out System.Int32 NewFaceCount)
```

## Parameters

- `Curve` (Curve): Pointer to the curve
- `NewEdgeCount` (System.Int32): Number of new edges to create when imprinting this curve
- `NewFaceCount` (System.Int32): Number of new faces to create when imprinting this curve

## Remarks

Call this method before calling IFace2::IImprintCurve to get the size of the edges and faces arrays.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IFace2.ImprintCurve`
