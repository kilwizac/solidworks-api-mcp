---
type: property
interface: IConfigurationManager
member: ShowConfigurationDescriptions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
readonly: false
---

# IConfigurationManager.ShowConfigurationDescriptions

Gets or sets whether to display configuration descriptions in ConfigurationManager.

## Signature

```csharp
System.Boolean ShowConfigurationDescriptions {get; set;}
```

## Return Value

True to display configuration descriptions, false to not

## Remarks

If you set this property to false, you cannot set IConfigurationManager::ShowConfigurationNames to false. Either the name or the description of a configuration must be shown.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)
