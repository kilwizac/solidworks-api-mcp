---
type: method
interface: IConfigurationManager
member: RemoveMarkForAllConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IConfigurationManager.RemoveMarkForAllConfigurations

Remove all marks indicating whether configurations need to be rebuilt and their configuration data saved every time the model document is saved.

## Signature

```csharp
System.Boolean RemoveMarkForAllConfigurations()
```

## Return Value

True if marks removed successfully, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IConfigurationManager.AddRebuildSaveMark`
