---
type: method
interface: ICamera
member: SetPositionEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.SetPositionEntity

Sets the entity to which the camera is attached.

## Signature

```csharp
void SetPositionEntity(MathPoint Point, System.Double PercentPosition, System.Object PositionEntity)
```

## Parameters

- `Point` (MathPoint): Pointer to the IMathPoint object indicating the camera position
- `PercentPosition` (System.Double): Camera point distance along the entity
- `PositionEntity` (System.Object): Entity for the camera position

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetPosition`
- `ICamera.GetPositionCartesian`
- `ICamera.GetPositionEntity`
- `ICamera.GetPositionSpherical`
- `ICamera.SetPositionCartesian`
- `ICamera.SetPositionSpherical`
- `ICamera.LockCameraPosition`
- `ICamera.PositionType`
