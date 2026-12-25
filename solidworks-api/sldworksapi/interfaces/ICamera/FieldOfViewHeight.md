---
type: property
interface: ICamera
member: FieldOfViewHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, ui]
readonly: false
---

# ICamera.FieldOfViewHeight

Gets the camera's height of the field of view.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double FieldOfViewHeight {get; set;}
```

## Return Value

Camera's height of the field of view

## Remarks

This property is only meaningful for a perspective camera.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)
- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)

## See Also

- `ICamera.FieldOfViewAngle`
- `ICamera.FieldOfViewDepth`
- `ICamera.Perspective`
