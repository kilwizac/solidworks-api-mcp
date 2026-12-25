---
type: method
interface: ICurve
member: IGetBCurveParamsSize3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP5
categories: [documents]
---

# ICurve.IGetBCurveParamsSize3

Gets the b-curve size.

## Signature

```csharp
System.Int32 IGetBCurveParamsSize3(System.Boolean WantCubicIn, System.Boolean WantNRational, System.Boolean ForceNonPeriodic)
```

## Parameters

- `WantCubicIn` (System.Boolean): True for cubic curves, false if not
- `WantNRational` (System.Boolean): True for non-rational curves, false if not
- `ForceNonPeriodic` (System.Boolean): True converts the curve to nonperiodic and returns parameters, false does not

## Return Value

Size of the data set returned by ICurve::IGetBCurveParams3

## Remarks

Use this method to control the type of information returned in the subsequent call to ICurve::IGetBCurveParams3.

To control the accuracy of the curve data, see IModeler::SetToleranceValue.

## Availability

SOLIDWORKS 2007 SP5, Revision Number 15.5

## See Also

- `ICurve.GetBCurveParams3`
