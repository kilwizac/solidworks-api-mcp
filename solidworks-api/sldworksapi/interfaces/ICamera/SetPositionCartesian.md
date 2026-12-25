---
type: method
interface: ICamera
member: SetPositionCartesian
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.SetPositionCartesian

Sets the Cartesian coordinates for the camera position.

## Signature

```csharp
void SetPositionCartesian(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate relative to the model origin
- `Y` (System.Double): y coordinate relative to the model origin
- `Z` (System.Double): z coordinate relative to the model origin

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetPosition`
- `ICamera.GetPositionCartesian`
- `ICamera.GetPositionEntity`
- `ICamera.GetPositionSpherical`
- `ICamera.SetPositionEntity`
- `ICamera.SetPositionSpherical`
- `ICamera.PositionType`
- `ICamera.LockCameraPosition`
