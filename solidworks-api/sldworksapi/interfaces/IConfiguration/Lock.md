---
type: property
interface: IConfiguration
member: Lock
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
readonly: false
---

# IConfiguration.Lock

Gets or sets whether the configuration is locked.

## Signature

```csharp
System.Boolean Lock {get; set;}
```

## Return Value

True for locked configuration, false for unlocked configuration

## Remarks

The names of configurations should not contain any of the special characters reserved
by SOLIDWORKS.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)
