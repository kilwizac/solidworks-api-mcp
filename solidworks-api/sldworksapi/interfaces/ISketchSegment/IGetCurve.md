---
type: method
interface: ISketchSegment
member: IGetCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
---

# ISketchSegment.IGetCurve

Gets the underlying curve for this sketch segment.

## Signature

```csharp
Curve IGetCurve()
```

## Return Value

Underlying curve

## Remarks

This operation only supports for ellipse, line, arc, spline, and parabola sketch items. All other sketch segment types will return NULL, and S_false for COM applications.

NOTE: Support for ellipse, line, and arc segments was introduced in SOLIDWORKS 2004.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Curve Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Curve_Spline_Points_Example_CPlusPlus_COM.htm)

## See Also

- `ISketchSegment.GetCurve`
