---
type: property
interface: ICamera
member: PositionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [features]
readonly: false
---

# ICamera.PositionType

Gets or sets the camera position type.

## Signature

```csharp
System.Int32 PositionType {get; set;}
```

## Return Value

Camera position type as defined in swCameraPositionType_e.

## Availability

SOLIDWORKS 2007 SP1, Revision Number 14

## Examples

- [Turn Cameras On and Off (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Turn_Cameras_On_and_Off_Example_VB.htm)

## See Also

- `ICamera.GetPosition`
- `ICamera.GetPositionCartesian`
- `ICamera.GetPositionEntity`
- `ICamera.GetPositionSpherical`
- `ICamera.SetPositionCartesian`
- `ICamera.SetPositionEntity`
- `ICamera.SetPositionSpherical`
- `ICamera.LockCameraPosition`
