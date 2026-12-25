---
type: method
interface: IFace2
member: ImprintCurve
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents, geometry]
---

# IFace2.ImprintCurve

Imprints a curve on the selected face.

## Signature

```csharp
void ImprintCurve(System.Object Curve, out System.Object NewEdges, out System.Object NewFaces)
```

## Parameters

- `Curve` (System.Object): Curve to imprint on the face
- `NewEdges` (System.Object): Array of new edges created by the imprinted curve
- `NewFaces` (System.Object): Array of new faces created by the imprinted curve

## Remarks

The specified curve must lie on the face.

To imprint a curve on a new face of a temporary body, create a copy of the original curve and imprint the copy of the curve on the new face.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IFace2.IImprintCurve`
- `IFace2.ImprintCurveCount`
