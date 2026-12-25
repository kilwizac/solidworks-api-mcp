---
type: property
interface: IFeatureManager
member: ViewDependencies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP5
categories: [features, ui]
readonly: false
---

# IFeatureManager.ViewDependencies

Gets or sets whether to view the FeatureManager design tree by its dependencies.

## Signature

```csharp
System.Boolean ViewDependencies {get; set;}
```

## Return Value

True to view the FeatureManager design tree by its dependencies, false to not (see Remarks)

## Remarks

Setting IFeatureManager::ViewDependencies to true sets IFeatureManager::ViewFeatures to false, and vice versa.

## Availability

SOLIDWORKS 2010 SP5, Revision Number 18.5

## Examples

- [Get and Set FeatureManager Design Tree Display (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_CSharp.htm)
- [Get and Set FeatureManager Design Tree Display (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_VBNET.htm)
- [Get and Set FeatureManager Design Tree Display (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_FeatureManager_Design_Tree_Display_Example_VB.htm)

## See Also

- `IFeatureManager.ShowFeatureDetails`
- `IFeatureManager.ShowHierarchyOnly`
