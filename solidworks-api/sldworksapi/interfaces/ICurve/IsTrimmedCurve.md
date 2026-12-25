---
type: method
interface: ICurve
member: IsTrimmedCurve
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# ICurve.IsTrimmedCurve

Gets whether the curve is trimmed.

## Signature

```csharp
System.Boolean IsTrimmedCurve()
```

## Return Value

True if this curve is a trimmed curve, false if other curve type

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Space Parameter Curve on Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Space_Parameter_Curve_on_Surface_Example_VB.htm)
- [Get Intersecting Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersecting_Faces_Example_VB.htm)
- [Get Sketch Segment and Curve Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_and_Curve_Data_Example_VB.htm)
- [Get Whether Sketch Segment is Trimmed (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Sketch_Segment_is_Trimmed_or_Not_Example_VB.htm)

## See Also

- `ICurve.IsBcurve`
- `ICurve.CreateTrimmedCurve2`
- `ICurve.Identity`
