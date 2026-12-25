---
type: method
interface: IConfiguration
member: GetChildren
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [documents]
---

# IConfiguration.GetChildren

Gets all of the children configurations of this derived configuration.

## Signature

```csharp
System.Object GetChildren()
```

## Return Value

Array containing the children configurations of this configuration

## Remarks

To determine if this configuration is derived, call IConfiguration::IsDerived.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Traverse Hierarchy of Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Hierarchy_of_Configurations_Example_VB.htm)
- [Work with Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.IGetChildren`
- `IConfiguration.GetParent`
- `IConfiguration.GetChildrenCount`
- `IConfiguration.GetRootComponent3`
