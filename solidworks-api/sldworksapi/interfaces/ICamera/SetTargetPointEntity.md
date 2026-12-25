---
type: method
interface: ICamera
member: SetTargetPointEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.SetTargetPointEntity

Gets the target point on the entity for the camera.

## Signature

```csharp
void SetTargetPointEntity(MathPoint Point, System.Double PercentTarget, System.Object TargetPointEntity)
```

## Parameters

- `Point` (MathPoint): Pointer to the IMathPoint object indicating the target point for the camera
- `PercentTarget` (System.Double): Target point distance along the entity
- `TargetPointEntity` (System.Object): Entity for the target point

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetTargetPointEntity`
- `ICamera.TargetPointBySelection`
- `ICamera.TargetPointPosition`
