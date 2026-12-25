---
type: property
interface: IModelView
member: Camera
returns: Camera
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IModelView.Camera

Gets or sets the camera.

## Signature

```csharp
Camera Camera {get; set;}
```

## Return Value

Camera

## Remarks

If the return value is Nothing or NULL, then the camera view for this model is turned off.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Turn Cameras On and Off (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Turn_Cameras_On_and_Off_Example_VB.htm)

## See Also

- `IModelView.SetCameraByName`
