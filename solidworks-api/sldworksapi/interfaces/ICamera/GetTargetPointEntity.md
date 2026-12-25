---
type: method
interface: ICamera
member: GetTargetPointEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.GetTargetPointEntity

Gets the target point on the entity for the camera.

## Signature

```csharp
System.Object GetTargetPointEntity(out MathPoint Point, out System.Double PercentTarget)
```

## Parameters

- `Point` (MathPoint): IMathPoint object indicating the target point for the camera
- `PercentTarget` (System.Double): Target point distance along the entity

## Return Value

Entity for the target point

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.SetTargetPointEntity`
- `ICamera.TargetPointBySelection`
- `ICamera.TargetPointPosition`
