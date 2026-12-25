---
type: interface
interface: IDerivedPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IDerivedPatternFeatureData

Allows access to a derived pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the derived pattern feature. Use IModelDocExtension::SelectByID2 to select the seed components and pattern feature in any order using Marks:
- seed component = 1
- pattern feature = 2

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the derived pattern feature.

NOTE: A derived pattern feature is also called a pattern driven pattern feature.

For more information, see the SOLIDWORKS Design user-interface help > Assemblies > Basic Component Operations > Component Patterns > Pattern Driven Component Pattern PropertyManager topic.

## Examples

- [Get and Set Seed Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_CSharp.htm)
- [Get and Set Seed Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VBNET.htm)
- [Get and Set Seed Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VB.htm)
- [Get Number of Instances Skipped in Driving Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_CSharp.htm)
- [Get Number of Instances Skipped in Driving Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VBNET.htm)
- [Get Number of Instances Skipped in Driving Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VB.htm)
- [Create Derived Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Derived_Pattern_Feature_Example_CSharp.htm)
- [Create Derived Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Derived_Pattern_Feature_Example_VBNET.htm)
- [Create Derived Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Derived_Pattern_Feature_Example_VB.htm)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
