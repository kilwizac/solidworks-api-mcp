---
type: property
interface: IConfigurationManager
member: ShowConfigurationNames
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
readonly: false
---

# IConfigurationManager.ShowConfigurationNames

Gets or sets whether to display configuration names in ConfigurationManager.

## Signature

```csharp
System.Boolean ShowConfigurationNames {get; set;}
```

## Return Value

True to display configuration names, false to not

## Remarks

If you set this property to false, you cannot set IConfigurationManager::ShowConfigurationDescriptions to false. Either the name or the description of a configuration must be shown.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)
