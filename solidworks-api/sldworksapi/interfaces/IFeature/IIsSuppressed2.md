---
type: method
interface: IFeature
member: IIsSuppressed2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.IIsSuppressed2

Gets whether the feature in the specified configurations is suppressed.

## Signature

```csharp
System.Boolean IIsSuppressed2(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined by swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations in this feature
- `Config_names` (System.String): Array of configuration names

## Return Value

Array of the suppression states for the feature in the specified configurations

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.ISetSuppression2`
- `IFeature.IsSuppressed2`
- `IFeature.SetSuppression2`
- `IFeature.Visible`
