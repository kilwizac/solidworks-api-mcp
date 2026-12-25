---
type: method
interface: ICamera
member: GetPositionEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.GetPositionEntity

Gets the entity to which the camera is attached.

## Signature

```csharp
System.Object GetPositionEntity(out MathPoint Point, out System.Double PercentPosition)
```

## Parameters

- `Point` (MathPoint): IMathPoint object indicating the camera position
- `PercentPosition` (System.Double): Camera point distance along the entity

## Return Value

Entity for the camera position

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetPosition`
- `ICamera.GetPositionCartesian`
- `ICamera.GetPositionSpherical`
- `ICamera.LockCameraPosition`
- `ICamera.PositionType`
- `ICamera.SetPositionCartesian`
- `ICamera.SetPositionEntity`
- `ICamera.SetPositionSpherical`
