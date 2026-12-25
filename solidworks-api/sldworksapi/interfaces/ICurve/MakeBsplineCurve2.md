---
type: method
interface: ICurve
member: MakeBsplineCurve2
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# ICurve.MakeBsplineCurve2

Creates a b-spline curve.

## Signature

```csharp
Curve MakeBsplineCurve2()
```

## Return Value

B-spline curve

## Remarks

This method uses the input curve as it is and allows lines and arcs.

To convert the arc or line to a b-spline, use any of these methods:
- ICurve::ConvertArcToBcurve
- ICurve::ConvertLineToBcurve
- ICurve::GetBCurveParams3 and ICurve::IGetBCurveParams3

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICurve.CreateTrimmedCurve2`
- `ICurve.ExtentCurve`
- `ICurve.IConvertPcurveToBcurveSize`
- `ICurve.IJoinCurves`
- `ICurve.JoinCurves`
- `ICurve.IReverseCurve`
- `ICurve.ReverseCurve`
- `ICurve.SimplifyBCurve`
