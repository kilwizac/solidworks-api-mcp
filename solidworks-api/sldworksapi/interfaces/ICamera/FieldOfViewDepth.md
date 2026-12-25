---
type: property
interface: ICamera
member: FieldOfViewDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, ui]
readonly: false
---

# ICamera.FieldOfViewDepth

Gets the camera's depth of the field of view.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double FieldOfViewDepth {get; set;}
```

## Return Value

Camera's depth of the field of view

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
- `ICamera.FieldOfViewHeight`
- `ICamera.Perspective`
