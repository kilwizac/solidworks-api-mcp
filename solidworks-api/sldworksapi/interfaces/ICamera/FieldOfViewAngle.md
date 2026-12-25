---
type: property
interface: ICamera
member: FieldOfViewAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, ui]
readonly: false
---

# ICamera.FieldOfViewAngle

Gets the camera's horizontal angle of the field of view.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double FieldOfViewAngle {get; set;}
```

## Return Value

Camera's horizontal angle of the field of view in radians

## Remarks

This property is only meaningful for a perspective camera.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)
- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)

## See Also

- `ICamera.FieldOfViewDepth`
- `ICamera.FieldOfViewHeight`
- `ICamera.Perspective`
