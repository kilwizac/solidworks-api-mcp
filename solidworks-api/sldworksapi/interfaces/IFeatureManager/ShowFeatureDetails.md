---
type: property
interface: IFeatureManager
member: ShowFeatureDetails
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP5
categories: [features]
readonly: false
---

# IFeatureManager.ShowFeatureDetails

Gets or sets whether to show the feature details in the FeatureManager design tree.

## Signature

```csharp
System.Boolean ShowFeatureDetails {get; set;}
```

## Return Value

True to show the feature details in the FeatureManager design tree, false to hide them (see Remarks)

## Remarks

Setting IFeatureManager::ShowFeatureDetails to true sets IFeatureManager::ShowHierarchyOnly to false, and vice versa.

This property affects the FeatureManager design tree view of the current configuration of an assembly. It does not affect other configurations.

## Availability

SOLIDWORKS 2010 SP5, Revision Number 18.5

## Examples

- [Get and Set FeatureManager Design Tree Display (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_CSharp.htm)
- [Get and Set FeatureManager Design Tree Display (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_VBNET.htm)
- [Get and Set FeatureManager Design Tree Display (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_VB.htm)

## See Also

- `IFeatureManager.ViewDependencies`
- `IFeatureManager.ViewFeatures`
- `IFeatureManager.ShowDisplayStateNames`
