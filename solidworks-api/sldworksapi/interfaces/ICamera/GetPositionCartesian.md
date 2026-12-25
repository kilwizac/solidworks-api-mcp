---
type: method
interface: ICamera
member: GetPositionCartesian
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
---

# ICamera.GetPositionCartesian

Gets the Cartesian coordinates for the camera position.

## Signature

```csharp
void GetPositionCartesian(out System.Double X, out System.Double Y, out System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate relative to the model origin
- `Y` (System.Double): y coordinate relative to the model origin
- `Z` (System.Double): z coordinate relative to the model origin

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `ICamera.GetPositionEntity`
- `ICamera.GetPositionSpherical`
- `ICamera.PositionType`
- `ICamera.GetPosition`
- `ICamera.LockCameraPosition`
- `ICamera.SetPositionCartesian`
- `ICamera.SetPositionEntity`
- `ICamera.SetPositionSpherical`
