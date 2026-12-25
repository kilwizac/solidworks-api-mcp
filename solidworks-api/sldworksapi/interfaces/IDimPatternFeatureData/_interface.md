---
type: interface
interface: IDimPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData

Allows access to a variable pattern feature, which uses a table to store the dimensions and values of the pattern instances.

## Remarks

Read Pattern Features and their Feature Data Objects.

The variable pattern feature uses a table to store the dimensions and values of pattern instances.

You can import tables and export tables using this interface.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the derived pattern feature. Use IModelDocExtension::SelectByID2 to select the reference geometry to drive the seed fature and the feature to pattern in any order using Marks:
- reference geometry to drive seed feature = 1048576
- feature to pattern = 4

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the derived pattern feature.

## Availability

Listed as new in SOLIDWORKS 2015 SP0 by the release notes.

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)
- [Delete Instances and Dimensions in Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_CSharp.htm)
- [Delete Instances and Dimensions in Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_VBNET.htm)
- [Delete Instances and Dimensions in Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_VB.htm)
- [Delete and Insert Instances in Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_CSharp.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VBNET.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IFeatureManager.FeatureAdvancedTableDrivenPattern`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
