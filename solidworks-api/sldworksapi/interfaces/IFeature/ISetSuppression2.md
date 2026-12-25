---
type: method
interface: IFeature
member: ISetSuppression2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.ISetSuppression2

Sets the suppression state of this feature.

## Signature

```csharp
System.Boolean ISetSuppression2(System.Int32 SuppressionState, System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `SuppressionState` (System.Int32): Suppression state as defined in swFeatureSuppressionAction_e
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations
- `Config_names` (System.String): Array of configuration names of size Config_count

## Return Value

True if feature is suppressed, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.SetSuppression2`
- `IFeature.IsSuppressed2`
- `IFeature.IIsSuppressed2`
- `IFeature.Visible`
