---
type: property
interface: ICamera
member: DepthOfFieldOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICamera.DepthOfFieldOffset

Gets the approximate distance from the camera's focal plane to point where focus is lost.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double DepthOfFieldOffset {get; set;}
```

## Return Value

Approximate distance from the camera's focal plane to the point where focus is lost

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)
- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)

## See Also

- `ICamera.DepthOfFieldEnabled`
