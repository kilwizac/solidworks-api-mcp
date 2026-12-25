---
type: method
interface: ISketchManager
member: CreateChamfer
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateChamfer

Creates a chamfer between two selected sketch entities.

## Signature

```csharp
SketchSegment CreateChamfer(System.Int32 Type, System.Double Distance, System.Double AngleORdist)
```

## Parameters

- `Type` (System.Int32): Type of chamfer as defined in swSketchChamferType_e
- `Distance` (System.Double): Distance of the chamfer
- `AngleORdist` (System.Double):

  - If Type = swSketchChamfer_DistanceDistance, then the second chamfer distance
  - If Type = swSketchChamfer_DistanceAngle, then the second chamfer angle
  - If Type = swSketchChamfer_DistanceEqual, then this argument is ignored because Distance
    is used for both edges

## Return Value

Sketch segment for the chamfer

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
