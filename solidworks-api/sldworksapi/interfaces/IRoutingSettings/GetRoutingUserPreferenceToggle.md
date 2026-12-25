---
type: method
interface: IRoutingSettings
member: GetRoutingUserPreferenceToggle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.GetRoutingUserPreferenceToggle

Gets whether the specified routing user preference is turned on.

## Signature

```csharp
System.Boolean GetRoutingUserPreferenceToggle(System.Int32 UserPreferenceToggle)
```

## Parameters

- `UserPreferenceToggle` (System.Int32): User preference as defined in swUserPreferenceRoutingToggle_e

## Return Value

True if on, false if off

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [IRoutingSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRoutingSettings.html)

## See Also

- `IRoutingSettings.SetRoutingUserPreferenceToggle`
