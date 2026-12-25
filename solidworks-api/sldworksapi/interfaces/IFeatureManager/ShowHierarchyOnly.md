---
type: property
interface: IFeatureManager
member: ShowHierarchyOnly
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP5
categories: [features]
readonly: false
---

# IFeatureManager.ShowHierarchyOnly

Gets or sets whether to show only the hierarchy in the FeatureManager design tree.

## Signature

```csharp
System.Boolean ShowHierarchyOnly {get; set;}
```

## Return Value

True to only show the hierarchy in the FeatureManager design tree, false to not (see Remarks)

## Remarks

Setting IFeatureManager::ShowHierarchyOnly to true sets IFeatureManager::ShowFeatureDetails to false, and vice versa.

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
