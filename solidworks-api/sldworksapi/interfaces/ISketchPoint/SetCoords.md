---
type: method
interface: ISketchPoint
member: SetCoords
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
---

# ISketchPoint.SetCoords

Sets the location of this sketch point.

## Signature

```csharp
System.Boolean SetCoords(System.Double Xx, System.Double Yy, System.Double Zz)
```

## Parameters

- `Xx` (System.Double): X component of the direction vector
- `Yy` (System.Double): Y component of the direction vector
- `Zz` (System.Double): Z component of the direction vector

## Return Value

True if the coordinates are successfully set, false if not

## Remarks

When setting new coordinate values to a sketch point, this method adheres to any constraints that are active in the sketch. If the sketch point is an end point of a sketch line that is constrained to be horizontal, then the values are adjusted according to that constraint.

To set the coordinates of a sketch point on a spline, the location of the sketch point must already exist on the spline. You cannot use this method to create a new sketch point that is not on the spline.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISketchPoint.GetCoords`
- `ISketchPoint.X`
- `ISketchPoint.Y`
- `ISketchPoint.Z`
