---
type: method
interface: IRoutingSettings
member: GetRoutingUserPreferenceStringValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRoutingSettings.GetRoutingUserPreferenceStringValue

Gets the string value of the specified routing user preference.

## Signature

```csharp
System.String GetRoutingUserPreferenceStringValue(System.Int32 UserPreference, System.Boolean UseDefaultVal)
```

## Parameters

- `UserPreference` (System.Int32): User preference as defined in swUserPreferenceRoutingFileLocations_e
- `UseDefaultVal` (System.Boolean): True to use the default, false to not

## Return Value

User preference

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [IRoutingSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRoutingSettings.html)

## See Also

- `IRoutingSettings.SetRoutingUserPreferenceStringValue`
