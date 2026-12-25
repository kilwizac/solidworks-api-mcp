---
type: method
interface: IModeler
member: CreatePCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# IModeler.CreatePCurve

Creates a pcurve.

## Signature

```csharp
System.Object CreatePCurve(System.Object Surface, System.Object Props, System.Object Knots, System.Object CtrlPtCoords)
```

## Parameters

- `Surface` (System.Object): Surface associated with the pcurve
- `Props` (System.Object): Array containing 4 integers packed into 2 double elements (see Remarks)
- `Knots` (System.Object): Array of numKnots (see Remarks)
- `CtrlPtCoords` (System.Object): Array of numCtrlPtCoord (see Remarks)

## Return Value

Pcurve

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

## Examples

- [Create Space Parameter Curve On Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Space_Parameter_Curve_on_Surface_Example_VB.htm)

## See Also

- `IModeler.ICreatePCurve`
- `ICurve.GetPCurveParams`
- `ICurve.IGetPCurveParams`
- `ICurve.IGetPCurveParamsSize`
- `IModeler.CreateBsplineCurve`
- `IModeler.ICreateBsplineCurve`
