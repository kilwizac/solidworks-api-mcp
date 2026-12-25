---
type: interface
interface: ILinearPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ILinearPatternFeatureData

Allows access to a linear pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the linear pattern feature.

| If... | To select an entity, use... |
|---|---|
| Using IModelDocExtension::SelectByID2 to select entities to pattern | 1 to mark Direction 1; 2 to mark Direction 2; 4 to mark the faces or features to pattern; 256 to mark the solid bodies to pattern; 134217728 to mark the structure systems to pattern; 2097152 to mark up-to references; 8388608 to mark seed geometry references if not using centroids to measure offsets |
| Directly selecting an entity | IEntity::Select4 with ISelectData::Mark=; 1 to mark Direction 1; 2 to mark Direction 2; IFeature::Select2 with Mark=; 4 to mark the faces or features to pattern; 256 to mark the bodies to pattern; 134217728 to mark the structure systems to pattern; 2097152 to mark up-to references; 8388608 to mark seed geometry references if not using centroids to measure offsets |

After calling IFeatureManager::CreateDefinition, you can initialize the feature data object using:
- ILinearPatternFeatureData::D1Axis to specify Direction 1.
- ILinearPatternFeatureData::BodyPattern to specify the type of seed entities to pattern:
  - ILinearPatternFeatureData::PatternBodyArray, PatternFaceArray, or PatternFeatureArray
- ILinearPatternFeatureData::D1EndCondition to specify either spacing and instances or offsetting from an up-to reference:

If explicitly setting spacing and instances, use:
- ILinearPatternFeatureData::D1Spacing to specify spacing between pattern instances

- ILinearPatternFeatureData::D1TotalInstances to specify the number of pattern instances.
- ILinearPatternFeatureData::D1ReverseDirection to reverse Direction 1.

If offsetting from an up-to reference, use:
- - ILinearPatternFeatureData::D1EndReference to specify the up-to reference.
  - ILinearPatternFeatureData::D1EndRefOffset to specify the distance between the last pattern instance and the up-to reference.
  - ILinearPatternFeatureData::D1EndRefReverseOffset to reverse the offset.
  - ILinearPatternFeatureData::D1EndUseSeedReference to specify either to measure the offset from seed geometry or a centroid. If true:
    - Use ILinearPatternFeatureData::D1EndSeedReference.
  - ILinearPatternFeatureData::D1EndUseSpacing to specify either spacing or number of instances with the up-to reference:
    - Use ILinearPatternFeatureData::D1Spacing, if D1EndUseSpacing is true.
    - Use ILinearPatternFeatureData::D1TotalInstances, if D1EndUseSpacing is false.
- All of the ILinearPatternFeatureData::D2* properties to specify Direction 2 for a bidirectional linear pattern.
- Other properties such as feature scope, instances to skip, propagate visual properties, geometry pattern, and vary sketch.

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the linear pattern feature.

After creating the linear pattern feature, you can:
- vary the spacing of pattern instances and dimensions by implementing IInstanceToVaryOptions.

- change the structure system to pattern.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Examples

- [Get Linear Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Linear Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Linear Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VB.htm)
- [Create Bidirectional Linear Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bidir_Linear_Pattern_Example_CSharp.htm)
- [Example on the help page of ILinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData.html)

## See Also

- `ILocalLinearPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
