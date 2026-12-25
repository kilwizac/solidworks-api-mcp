---
type: method
interface: IConfiguration
member: GetParent
returns: Configuration
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [documents]
---

# IConfiguration.GetParent

Gets the parent configuration of this derived configuration.

## Signature

```csharp
Configuration GetParent()
```

## Return Value

Parent configuration of this derived configuration

## Remarks

To determine if this configuration is derived, call IConfiguration::IsDerived.

## Availability

SOLIDWORKS 2003 SP1, Revision number 11.1

## Examples

- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)
- [Traverse Hierarchy of Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Hierarchy_of_Configurations_Example_VB.htm)
- [Work with Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.GetChildren`
- `IConfiguration.GetChildrenCount`
- `IConfiguration.IGetChildren`
- `IConfiguration.GetRootComponent3`
