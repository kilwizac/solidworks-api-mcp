---
type: method
interface: IFeature
member: SetSuppression2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.SetSuppression2

Sets the suppression state of this feature.

## Signature

```csharp
System.Boolean SetSuppression2(System.Int32 SuppressionState, System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `SuppressionState` (System.Int32): Suppression state as defined in swFeatureSuppressionAction_e
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e (see Remarks)
- `Config_names` (System.Object): Array of configuration names; valid only if Config_opt set to swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

True if successful, false if not

## Remarks

This method requires that you specify Config_opt.

SOLIDWORKS does not allow suppressing features while a PropertyManager page is open.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.ISetSuppression2`
- `IFeature.IIsSuppressed2`
- `IFeature.IsSuppressed2`
- `IFeature.Visible`
