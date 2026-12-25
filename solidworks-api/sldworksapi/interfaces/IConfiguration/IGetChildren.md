---
type: method
interface: IConfiguration
member: IGetChildren
returns: Configuration
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [documents]
---

# IConfiguration.IGetChildren

Gets all of the children configurations of this derived configuration.

## Signature

```csharp
Configuration IGetChildren(System.Int32 NumChildren)
```

## Parameters

- `NumChildren` (System.Int32): Number of children configurations of this configuration

## Return Value

- in-process, unmanaged C++: Pointer to an array containing the children configurations of this configuration

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

To determine if this configuration is derived, call IConfiguration::IsDerived.

Before calling this method, call IConfiguration::GetChildrenCount.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## See Also

- `IConfiguration.GetChildren`
- `IConfiguration.GetParent`
- `IConfiguration.GetRootComponent3`
