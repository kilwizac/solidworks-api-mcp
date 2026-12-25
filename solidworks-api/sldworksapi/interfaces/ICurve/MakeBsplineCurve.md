---
type: method
interface: ICurve
member: MakeBsplineCurve
returns: Curve
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [documents]
---

# ICurve.MakeBsplineCurve

Obsolete. Superseded by ICurve::MakeBsplineCurve2.

## Signature

```csharp
Curve MakeBsplineCurve()
```

## Return Value

Pointer to the arc or line

## Remarks

To convert the arc or line to a b-spline curve, use any of these methods:
- ICurve::ConvertArcToBcurve
- ICurve::ConvertLineToBcurve
- ICurve::GetBCurveParams or ICurve::IGetBCurveParmas

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICurve.IsBcurve`
- `ICurve.SimplifyBCurve`
