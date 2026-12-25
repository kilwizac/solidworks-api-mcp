---
type: method
interface: IModeler
member: ICreateBsplineCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IModeler.ICreateBsplineCurve

Creates a b-spline curve.

## Signature

```csharp
Curve ICreateBsplineCurve(ref System.Int32 Properties, ref System.Double KnotArray, ref System.Double ControlPointCoordArray)
```

## Parameters

- `Properties` (System.Int32): Array containing 4 integers packed into 2 double elements (see Remarks)
- `KnotArray` (System.Double): Array of numKnots doubles (see Remarks)
- `ControlPointCoordArray` (System.Double): Array of NumCtrlPtCoord doubles (see Remarks)

## Return Value

B-spline curve

## Remarks

The Properties argument contains the following values:
- DimensionControlPoints
- Order
- NumCtrlPoints
- Periodicity

| Length of this array... | Given by... |
|---|---|
| Knots | numKnots = NumCtrlPoints + Order |
| CtrlPtCoords | NumCtrlPtCoord = NumCtrlPoints + DimensionControlPoints |

## See Also

- `IModeler.CreateBsplineCurve`
- `IModeler.CreateBsplineSurface`
- `IModeler.ICreateBsplineSurface`
