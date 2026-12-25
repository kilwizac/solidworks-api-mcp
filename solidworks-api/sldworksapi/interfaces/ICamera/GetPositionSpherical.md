---
type: method
interface: ICamera
member: GetPositionSpherical
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.GetPositionSpherical

Gets the spherical coordinates for the camera position relative to the target, based on a sphere around the Z axis with the zero (0) point at the target.

## Signature

```csharp
void GetPositionSpherical(out System.Double L, out System.Double A1, out System.Double A2)
```

## Parameters

- `L` (System.Double): Distance from target
- `A1` (System.Double): Longitude about target
- `A2` (System.Double): Latitude about target

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetPosition`
- `ICamera.GetPositionCartesian`
- `ICamera.GetPositionEntity`
- `ICamera.SetPositionCartesian`
- `ICamera.SetPositionEntity`
- `ICamera.SetPositionSpherical`
- `ICamera.LockCameraPosition`
- `ICamera.PositionType`
