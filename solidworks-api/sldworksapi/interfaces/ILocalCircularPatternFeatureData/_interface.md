---
type: interface
interface: ILocalCircularPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ILocalCircularPatternFeatureData

Allows access to a circular component pattern feature in an assembly.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the local circular pattern feature.

| If... | To select a component, use... |
|---|---|
| Using IModelDocExtension::SelectByID2 to select components, ordered selection of the components is required | 1 to mark the components to pattern; 2 to mark the axis |
| Directly selecting a component or axis | ISelectData::Mark and Component2::Select3; 1 to mark the components to pattern; 2 to mark the axis |

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the local circular pattern feature.

## Examples

- [Get and Set Seed Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_CSharp.htm)
- [Get and Set Seed Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VBNET.htm)
- [Get and Set Seed Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VB.htm)
- [Create Local Circular Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Circular_Pattern_Example_CSharp.htm)
- [Example on the help page of ILocalCircularPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILocalCircularPatternFeatureData.html)

## See Also

- `ICircularPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
