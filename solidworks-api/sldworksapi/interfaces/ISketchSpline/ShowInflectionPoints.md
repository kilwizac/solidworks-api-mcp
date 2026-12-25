---
type: property
interface: ISketchSpline
member: ShowInflectionPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchSpline.ShowInflectionPoints

Gets or sets whether show the inflection points of this spline.

## Signature

```csharp
System.Boolean ShowInflectionPoints {get; set;}
```

## Return Value

True to show the inflection points, false to not

## Remarks

Inflection points indicate where the concavity of the spline changes.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Spline Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Properties_Example_VB.htm)

## See Also

- `ISketchSpline.DeletePoint`
- `ISketchSpline.GetPointCount`
- `ISketchSpline.GetPoints2`
- `ISketchSpline.IEnumPoints`
- `ISketchSpline.InsertPoint`
- `ISplineHandle.SplinePointNumber`
