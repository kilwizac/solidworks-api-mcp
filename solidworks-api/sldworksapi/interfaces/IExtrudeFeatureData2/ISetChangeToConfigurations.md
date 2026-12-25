---
type: method
interface: IExtrudeFeatureData2
member: ISetChangeToConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IExtrudeFeatureData2.ISetChangeToConfigurations

Applies changes made to this extrude feature to the specified configurations.

## Signature

```csharp
System.Boolean ISetChangeToConfigurations(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations to modify
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the names of the configurations to modify

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if the operation succeeds, false if it fails

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IExtrudeFeatureData2.SetChangeToConfigurations`
