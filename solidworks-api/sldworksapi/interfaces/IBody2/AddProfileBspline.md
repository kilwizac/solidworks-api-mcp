---
type: method
interface: IBody2
member: AddProfileBspline
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.AddProfileBspline

Creates an B-spline profile curve and returns a pointer to that curve.

## Signature

```csharp
System.Object AddProfileBspline(System.Object Props, System.Object Knots, System.Object CtrlPtCoords)
```

## Parameters

- `Props` (System.Object): Contains 4 integers packed into 2 double elements (see Remarks)
- `Knots` (System.Object): Array of numKnots (see Remarks)
- `CtrlPtCoords` (System.Object): Array of numCtrlPtCoord (see Remarks)

## Return Value

Curve

## Remarks

You can use this method with IBody2::CreateRevolutionSurface to generate any surface of revolution or with IBody2::CreateExtrusionSurface to generate a tabulated cylinder.

The Props argument contains the following values:
- DimensionControlPoints
- Order
- NumCtrlPoints
- Periodicity

The length of the knots array is given by:

numKnots = NumCtrlPoints + Order

The length of the CtrlPtCoords is given by:

NumCtrlPtCoord = NumCtrlPoints + DimensionControlPoints

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Reference Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_CSharp.htm)
- [Create Reference Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VBNET.htm)
- [Create Reference Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VB.htm)

## See Also

- `IBody2.IAddProfileBspline`
