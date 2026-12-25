---
type: property
interface: IConfiguration
member: HideNewComponentModels
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents]
readonly: false
---

# IConfiguration.HideNewComponentModels

Gets or sets whether new components are hidden in this inactive configuration.

## Signature

```csharp
System.Boolean HideNewComponentModels {get; set;}
```

## Return Value

True hides new components, false create new components as shown in this configuration

## Remarks

This setting is only valid when the configuration is not the active configuration.

This property applies only to assembly configurations. SOLIDWORKS always returns false when you get this property on a part configuration. This property has no effect on part configurations.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)
- [Traverse Hierarchy of Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Hierarchy_of_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.SuppressNewComponentModels`
