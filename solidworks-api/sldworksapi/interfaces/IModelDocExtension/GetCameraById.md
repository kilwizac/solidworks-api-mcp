---
type: method
interface: IModelDocExtension
member: GetCameraById
returns: Camera
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, ui]
---

# IModelDocExtension.GetCameraById

Gets a camera using the specified camera ID.

## Signature

```csharp
Camera GetCameraById(System.Int32 CameraId)
```

## Parameters

- `CameraId` (System.Int32): Camera ID (see Remarks)

## Return Value

Camera

## Remarks

A valid ID is 0 <= ID <= (IModelDocExtension::GetCameraCount -1).

CameraId is reassigned if there are multiple cameras and one of those cameras is deleted. For example:

| If... | And Camera2 is deleted, then... |
|---|---|
| CameraId = 1 for Camera1 | CameraId = 1 for Camera1 |
| CameraId = 2 for Camera2 | Deleted |
| CameraId = 3 for Camera3 | CameraId = 2 for Camera3 |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Turn Cameras On and Off (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Turn_Cameras_On_and_Off_Example_VB.htm)

## See Also

- `IModelDocExtension.GetCameraDefinition`
- `IModelDocExtension.InsertCamera`
