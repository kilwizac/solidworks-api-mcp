---
type: method
interface: ICurve
member: Identity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ICurve.Identity

Gets the type of curve.

## Signature

```csharp
System.Int32 Identity()
```

## Return Value

Type of curve as defined in swCurveTypes_e

## Remarks

If the return value is TRIMMED_TYPE, then the original untrimmed curve type may be established by calling ICurve::IsLine, ICurve::IsBcurve or ICurve::IsCircle.

To determine if a circular edge is a complete circle or an arc, see IEdge::GetCurveParams2 or IEdge::IGetCurveParams2.

## Examples

- [Get Length of Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Length_of_Edge_Example_VB.htm)
- [Get Length of Spline or Elliptical Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Length_of_Spline_or_Elliptical_Edge_Example_VB.htm)

## See Also

- `ICurve.IsEllipse`
- `ICurve.IsTrimmedCurve`
- `ICurve.IsBcurve`
- `ICurve.IsCircle`
- `ICurve.IsLine`
