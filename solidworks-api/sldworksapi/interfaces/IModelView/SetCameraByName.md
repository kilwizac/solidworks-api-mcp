---
type: method
interface: IModelView
member: SetCameraByName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# IModelView.SetCameraByName

Sets the model view to that of the specified camera, if in camera view mode.

## Signature

```csharp
System.Boolean SetCameraByName(System.String Name)
```

## Parameters

- `Name` (System.String): Feature name of the camera to use to set the model view, if in camera view mode

## Return Value

True if the camera is set, false if not

## Remarks

| If you specify... | Then... |
|---|---|
| A nonexistent camera when another camera view is active | Return value is false and the other camera view remains active |
| An empty string when another camera view is active | Return value is True and the camera view is turned off for this model view |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Turn Cameras On and Off (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Turn_Cameras_On_and_Off_Example_VB.htm)

## See Also

- `IModelView.Camera`
