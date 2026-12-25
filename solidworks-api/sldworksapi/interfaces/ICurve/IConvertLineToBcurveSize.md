---
type: method
interface: ICurve
member: IConvertLineToBcurveSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ICurve.IConvertLineToBcurveSize

Converts the specified line into a b-spline curve.

## Signature

```csharp
System.Int32 IConvertLineToBcurveSize(ref System.Double StartPoint, ref System.Double EndPoint)
```

## Parameters

- `StartPoint` (System.Double): Array values for the coordinates of the start point of the line
- `EndPoint` (System.Double): Array values for the coordinates of the end point of the line

## Return Value

Array giving the b-spline representation of the line

## See Also

- `ICurve.ConvertLineToBcurve`
- `ICurve.ConvertArcToBcurve`
- `ICurve.IsLine`
- `ICurve.MakeBsplineCurve`
- `ICurve.IConvertArcToBcurveSize`
- `ICurve.IConvertPcurveToBcurveSize`
- `ICurve.GetBCurveParams`
- `ICurve.ExtentCurve`
- `ICurve.IGetBCurveParams`
- `ICurve.IGetBCurveParamsSize2`
- `ICurve.IsBcurve`
- `ICurve.SimplifyBCurve`
