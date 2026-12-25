---
type: method
interface: IRoutingSettings
member: SetRoutingUserPreferenceIntegerValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.SetRoutingUserPreferenceIntegerValue

Sets an integer value for the specified routing user preference.

## Signature

```csharp
System.Boolean SetRoutingUserPreferenceIntegerValue(System.Int32 UserPreferenceValue, System.Int32 Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference as defined in swUserPreferenceRoutingInteger_e
- `Value` (System.Int32): Integer value of the specified user preference

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.GetRoutingUserPreferenceIntegerValue`
