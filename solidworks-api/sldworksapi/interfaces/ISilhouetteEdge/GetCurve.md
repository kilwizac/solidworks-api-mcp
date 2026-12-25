---
type: method
interface: ISilhouetteEdge
member: GetCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [drawings, geometry]
---

# ISilhouetteEdge.GetCurve

Gets the curve for this silhouette edge.

## Signature

```csharp
Curve GetCurve()
```

## Return Value

Curve

## Remarks

After getting the curve, then you can create annotations on that curve.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISilhouetteEdge.GetEndPoint`
- `ISilhouetteEdge.GetStartPoint`
