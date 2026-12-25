---
type: method
interface: ICamera
member: GetFocalDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICamera.GetFocalDistance

Gets the camera's focal distance.

## Signature

```csharp
System.Double GetFocalDistance()
```

## Return Value

Camera's focal distance

## Remarks

If the camera is locked to a reference, then the return value might be different than the numeric value shown in the Camera PropertyManager.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)
- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)
