---
type: method
interface: ICurve
member: IGetTessPtsSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [documents]
---

# ICurve.IGetTessPtsSize

Gets the size of the array required by ICurve::IGetTessPts.

## Signature

```csharp
System.Int32 IGetTessPtsSize(System.Double ChordTolerance, System.Double LengthTolerance, ref System.Double StartPoint, ref System.Double EndPoint)
```

## Parameters

- `ChordTolerance` (System.Double):

  Chord tolerance to be used in tessellation (meters); this is the maximum permitted
  distance from a cord to the curve between the cord endpoints
- `LengthTolerance` (System.Double):

  Length tolerance to be used to filter out very short segments (meters); tessellated
  segments shorter than this value are not returned
- `StartPoint` (System.Double): Pointer to an array containing the start point of the curve
- `EndPoint` (System.Double): Pointer to an array containing the end point of the curve

## Return Value

Number of doubles returned when ICurve::IGetTessPts is called

## Remarks

To get the actual tessellation points, use ICurve::IGetTessPts. Arguments passed to ICurve::IGetTessPts must match the arguments passed to this method.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `ICurve.GetTessPts`
