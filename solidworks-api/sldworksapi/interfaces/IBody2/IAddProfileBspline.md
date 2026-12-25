---
type: method
interface: IBody2
member: IAddProfileBspline
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileBspline

Creates an B-spline profile curve and returns a pointer to that curve.

## Signature

```csharp
Curve IAddProfileBspline(System.Object Props, System.Object Knots, System.Object CtrlPtCoords)
```

## Parameters

- `Props` (System.Object): Contains four integers packed into two double elements (see Remarks)
- `Knots` (System.Object): Array of numKnots (see Remarks)
- `CtrlPtCoords` (System.Object): Array of numCtrlPtCoord (see Remarks)

## Return Value

ICurve

## Remarks

You can use this method with IBody2::ICreateRevolutionSurface to generate any surface of revolution or with IBody2::ICreateExtrusionSurface to generate a tabulated cylinder.

The Props argument contains the following values:
- DimensionControlPoints
- Order
- NumCtrlPoints
- Periodicity

The length of the knots array is given by:

numKnots = NumCtrlPoints + Order

The length of the CtrlPtCoords is given by:

numCtrlPtCoord = NumCtrlPoints + DimensionControlPoints

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.AddProfileBspline`
