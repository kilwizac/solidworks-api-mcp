---
type: interface
interface: ICircularPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ICircularPatternFeatureData

Allows access to a circular pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the circular pattern feature.

| If... | Use... |
|---|---|
| Using IModelDocExtension::SelectByID2 to select entities | 1 to mark the direction axis; 4 to mark the features to pattern; 256 to mark the bodies to pattern; 134217728 to mark the structure systems to pattern |

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the circular pattern feature.

After creating the circular pattern feature, you can:
- vary the spacing of pattern instances and dimensions by implementing IInstanceToVaryOptions.

- change the structure system to pattern.

## Examples

- [Get Transform for Each Circular Pattern Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_CSharp.htm)
- [Get Transform for Each Circular Pattern Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_VBNET.htm)
- [Get Transform for Each Circular Pattern Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_VB.htm)
- [Create Bidirectional Circular Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_CSharp.htm)
- [Create Bidirectional Circular Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VBNET.htm)
- [Create Bidirectional Circular Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidirectional_Circular_Pattern_Feature_Example_VB.htm)

## See Also

- `ILocalCircularPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
