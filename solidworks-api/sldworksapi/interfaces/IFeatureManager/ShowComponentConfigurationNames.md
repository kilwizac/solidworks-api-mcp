---
type: property
interface: IFeatureManager
member: ShowComponentConfigurationNames
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP3
categories: [features]
readonly: false
---

# IFeatureManager.ShowComponentConfigurationNames

Gets or sets whether to show the active configuration's component configuration names in the FeatureManager design tree.

## Signature

```csharp
System.Boolean ShowComponentConfigurationNames {get; set;}
```

## Return Value

True shows the active configuration's component configuration names, false does not

## Availability

SOLIDWORKS 2007 SP3, Revision Number 15.3

## Examples

- [Show Components and Component Configurations Names and Descriptions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_Components_and_Component_Configurations_Names_and_Descriptions_Example_VB.htm)

## See Also

- `IFeatureManager.ShowComponentConfigurationDescriptions`
- `IFeatureManager.ShowComponentDescriptions`
- `IFeatureManager.ShowComponentNames`
- `IFeatureManager.ShowFeatureDescription`
- `IFeatureManager.ShowFeatureName`
- `IFeatureManager.ShowDisplayStateNames`
