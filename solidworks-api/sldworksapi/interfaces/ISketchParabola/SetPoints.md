---
type: method
interface: ISketchParabola
member: SetPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP5
categories: [sketches]
---

# ISketchParabola.SetPoints

Sets all four sketch points for a parabola.

## Signature

```csharp
System.Boolean SetPoints(System.Double CenterX, System.Double CenterY, System.Double CenterZ, System.Double ApexX, System.Double ApexY, System.Double ApexZ, System.Double StartX, System.Double StartY, System.Double StartZ, System.Double EndX, System.Double EndY, System.Double EndZ)
```

## Parameters

- `CenterX` (System.Double): x coordinate of center (focal) sketch point
- `CenterY` (System.Double): y coordinate of center (focal) sketch point
- `CenterZ` (System.Double): z coordinate of center (focal) sketch point
- `ApexX` (System.Double): x coordinate of apex sketch point
- `ApexY` (System.Double): y coordinate of apex sketch point
- `ApexZ` (System.Double): z coordinate of apex sketch point
- `StartX` (System.Double): x coordinate of start sketch point
- `StartY` (System.Double): y coordinate of start sketch point
- `StartZ` (System.Double): z coordinate of start sketch point
- `EndX` (System.Double): x coordinate of end sketch point
- `EndY` (System.Double): y coordinate of end sketch point
- `EndZ` (System.Double): z coordinate of end sketch point

## Return Value

True if all four sketch points are set, false if not

## Availability

SOLIDWORKS 2007 SP5, Revision Number 15.5
