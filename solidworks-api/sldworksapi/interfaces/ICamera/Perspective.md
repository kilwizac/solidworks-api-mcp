---
type: property
interface: ICamera
member: Perspective
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICamera.Perspective

Gets whether the camera is in perspective mode or not.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean Perspective {get; set;}
```

## Return Value

True if camera is in perspective mode, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cavity_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)
- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)

## See Also

- `ICamera.FieldOfViewAngle`
- `ICamera.FieldOfViewDepth`
- `ICamera.FieldOfViewHeight`
