---
type: method
interface: IConfiguration
member: GetChildrenCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [documents]
---

# IConfiguration.GetChildrenCount

Gets the number of children for this configuration.

## Signature

```csharp
System.Int32 GetChildrenCount()
```

## Return Value

Number of children in this configuration

## Remarks

Call this method before calling IConfiguration::IGetChildren.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Work with Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `IConfiguration.GetChildren`
