---
type: property
interface: ICamera
member: DepthOfFieldEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICamera.DepthOfFieldEnabled

Gets whether depth of field effects are enabled or disabled.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean DepthOfFieldEnabled {get; set;}
```

## Return Value

True if depth of field effects are enabled, false if they are disabled

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Insert Camera (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_CSharp.htm)
- [Insert Camera (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VBNET.htm)
- [Insert Camera (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Camera_Example_VB.htm)

## See Also

- `ICamera.DepthOfFieldOffset`
