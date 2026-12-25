---
type: method
interface: IExtrudeFeatureData2
member: SetChangeToConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetChangeToConfigurations

Applies changes made to this extrude feature to the specified configurations.

## Signature

```csharp
System.Boolean SetChangeToConfigurations(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of the names of the configurations to modify

## Return Value

True if the operation succeeds, false if it fails

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IExtrudeFeatureData2.ISetChangeToConfigurations`
