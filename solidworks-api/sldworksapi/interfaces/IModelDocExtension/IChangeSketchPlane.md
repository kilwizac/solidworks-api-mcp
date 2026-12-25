---
type: method
interface: IModelDocExtension
member: IChangeSketchPlane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, sketches, ui]
---

# IModelDocExtension.IChangeSketchPlane

Changes the plane used by a sketch by moving the selected sketch to the selected plane in the specified configurations.

## Signature

```csharp
System.Boolean IChangeSketchPlane(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configurations as defined by swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations
- `Config_names` (System.String): Array of configuration names

## See Also

- `IModelDocExtension.ChangeSketchPlane`
