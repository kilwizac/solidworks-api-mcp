---
type: method
interface: IRoutingSettings
member: SetRoutingUserPreferenceStringValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.SetRoutingUserPreferenceStringValue

Sets a string value for the specified routing user preference.

## Signature

```csharp
System.Boolean SetRoutingUserPreferenceStringValue(System.Int32 UserPreference, System.String Value)
```

## Parameters

- `UserPreference` (System.Int32): User preference as defined in swUserPreferenceRoutingFileLocations_e
- `Value` (System.String): String value of the specified user preference

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.GetRoutingUserPreferenceStringValue`
