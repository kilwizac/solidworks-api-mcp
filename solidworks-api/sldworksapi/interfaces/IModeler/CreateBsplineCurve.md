---
type: method
interface: IModeler
member: CreateBsplineCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IModeler.CreateBsplineCurve

Creates a b-spline curve.

## Signature

```csharp
System.Object CreateBsplineCurve(System.Object Props, System.Object Knots, System.Object CtrlPtCoords)
```

## Parameters

- `Props` (System.Object): Array containing 4 integers packed into 2 double elements (see Remarks)
- `Knots` (System.Object): Array of numKnots doubles (see Remarks)
- `CtrlPtCoords` (System.Object): Array of NumCtrlPtCoord doubles (see Remarks)

## Return Value

B-spline curve

## Remarks

The Props argument contains the following values:
- DimensionControlPoints
- Order
- NumCtrlPoints
- Periodicity

| Length of this array... | Given by... |
|---|---|
| Knots | numKnots = NumCtrlPoints + Order |
| CtrlPtCoords | NumCtrlPtCoord = NumCtrlPoints + DimensionControlPoints |

## See Also

- `IModeler.ICreateBsplineCurve`
- `IBody2.AddProfileBspline`
- `IBody2.IAddProfileBspline`
