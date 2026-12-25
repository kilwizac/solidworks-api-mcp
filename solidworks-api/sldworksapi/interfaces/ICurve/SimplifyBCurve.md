---
type: method
interface: ICurve
member: SimplifyBCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ICurve.SimplifyBCurve

Simplifies a b-curve.

## Signature

```csharp
Curve SimplifyBCurve(System.Double TolIn)
```

## Parameters

- `TolIn` (System.Double): Tolerance

## Return Value

Pointer to simplified b-curve

## Availability

SOLIDWORKS 2006 FCS, revision Number 14.0

## See Also

- `ICurve.ConvertArcToBcurve`
- `ICurve.ConvertLineToBcurve`
- `ICurve.ExtentCurve`
- `ICurve.GetBCurveParams`
- `ICurve.IConvertArcToBcurveSize`
- `ICurve.IConvertLineToBcurveSize`
- `ICurve.IConvertPcurveToBcurveSize`
- `ICurve.IGetBCurveParams`
- `ICurve.IGetBCurveParamsSize2`
- `ICurve.IsBcurve`
