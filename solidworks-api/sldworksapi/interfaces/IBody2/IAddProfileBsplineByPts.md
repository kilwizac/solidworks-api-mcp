---
type: method
interface: IBody2
member: IAddProfileBsplineByPts
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileBsplineByPts

Adds a profile B-spline.

## Signature

```csharp
Curve IAddProfileBsplineByPts(System.Int32 NumPoints, ref System.Double PointArray)
```

## Parameters

- `NumPoints` (System.Int32): Number of B-spline points
- `PointArray` (System.Double): 0-based array of 3 * NumPoints doubles

## Return Value

Pointer to the profile B-spline, ICurve

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.AddProfileBsplineByPts`
