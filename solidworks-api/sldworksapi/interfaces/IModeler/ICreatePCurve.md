---
type: method
interface: IModeler
member: ICreatePCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# IModeler.ICreatePCurve

Creates a pcurve.

## Signature

```csharp
Curve ICreatePCurve(Surface Surface, ref System.Int32 Props, ref System.Double Knots, ref System.Double CtrlPtCoords)
```

## Parameters

- `Surface` (Surface): Surface associated with the pcurve
- `Props` (System.Int32): Array containing 4 integers packed into 2 double elements (see Remarks)
- `Knots` (System.Double): Array of numKnots (see Remarks)
- `CtrlPtCoords` (System.Double): Array of numCtrlPtCoord (see Remarks)

## Remarks

The Props argument contains the following values:
- DimensionControlPoints
- Order
- NumCtrlPoints
- Periodicity

| Length of this array... | Given by... |
|---|---|
| Knots | numKnots = NumCtrlPoints + Order |
| CtrlPtCoords | NumCtrlPtCoord = NumCtrlPoints * DimensionControlPoints |

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModeler.CreatePCurve`
- `ICurve.GetPCurveParams`
- `ICurve.IGetPCurveParams`
- `ICurve.IGetPCurveParamsSize`
- `IModeler.CreateBsplineCurve`
- `IModeler.ICreateBsplineCurve`
