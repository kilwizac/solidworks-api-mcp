---
type: property
interface: IConfiguration
member: SuppressNewComponentModels
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents]
readonly: false
---

# IConfiguration.SuppressNewComponentModels

Gets or sets whether new components are suppressed in this configuration.

## Signature

```csharp
System.Boolean SuppressNewComponentModels {get; set;}
```

## Return Value

True suppresses the new component in this configuration, false resolves it

## Remarks

This setting applies only to inactive configurations.

This property applies only to assembly configurations. SOLIDWORKS always returns false when you get this property on a part configuration. Setting this property on a part configuration has no effect.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)
- [Traverse Hierarchy of Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Hierarchy_of_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.HideNewComponentModels`
- `IConfiguration.GetComponentSuppressionState`
