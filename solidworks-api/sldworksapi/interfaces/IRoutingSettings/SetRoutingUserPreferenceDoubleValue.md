---
type: method
interface: IRoutingSettings
member: SetRoutingUserPreferenceDoubleValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.SetRoutingUserPreferenceDoubleValue

Sets a double value for the specified routing user preference.

## Signature

```csharp
System.Boolean SetRoutingUserPreferenceDoubleValue(System.Int32 UserPreferenceValue, System.Double Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference as defined in swUserPreferenceRoutingDouble_e
- `Value` (System.Double): Double value of the specified user preference

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.GetRoutingUserPreferenceDoubleValue`
