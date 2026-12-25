---
type: method
interface: IRoutingSettings
member: SetRoutingUserPreferenceToggle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.SetRoutingUserPreferenceToggle

Sets whether the specified routing user preference is turned on or off.

## Signature

```csharp
void SetRoutingUserPreferenceToggle(System.Int32 UserPreferenceValue, System.Boolean OnFlag)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference as defined in swUserPreferenceRoutingToggle_e
- `OnFlag` (System.Boolean): True to turn on, false to turn off

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.GetRoutingUserPreferenceToggle`
