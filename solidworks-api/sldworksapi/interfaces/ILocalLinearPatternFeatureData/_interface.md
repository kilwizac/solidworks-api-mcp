---
type: interface
interface: ILocalLinearPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ILocalLinearPatternFeatureData

Allows access to a linear component pattern feature in an assembly.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the D1 and D2 end (and seed) reference entities to create the linear component pattern feature.

| If... | To select an up-to entity (vertex, edge, face, or plane), use... | To select a body, use... | To select a component, use... |
|---|---|---|---|
| Using IModelDocExtension::SelectByID2 to select entities, solid bodies, or components requires ordered selection | Mark = 256 to select the Direction 1 end reference; Mark = 512 to select the Direction 1 end seed reference; Mark = 1024 to select the Direction 2 end reference; Mark = 2048 to select the Direction 2 end seed reference | Mark = 1 to mark Direction 1; Mark = 256 to mark the solid bodies to pattern | Mark = 1 to mark the components to pattern; Mark = 2 to mark Direction 1 and Mark = 4 to mark Direction 2 |
| Directly selecting an entity, solid body, or component | IEntity::Select4 with: ISelectData::Mark = 256 to select the Direction 1 end reference; ISelectData::Mark = 512 to select the Direction 1 end seed reference; ISelectData::Mark = 1024 to select the Direction 2 end reference; ISelectData::Mark = 2048 to select the Direction 2 end seed reference | IEntity::Select4 with ISelectData::Mark = 1 to mark Direction 1; IBody2::Select2 with ISelectData::Mark = 256 to mark the bodies to pattern | IComponent2::Select4 and ISelectData::Mark = 1 to mark the components to pattern; IEntity::Select4 and ISelectData::Mark = 2 for Direction 1; Mark=4 for Direction 2 |

After calling IFeatureManager::CreateDefinition, you can further initialize the feature data object using:
- ILocalLinearPatternFeatureData::D1Axis to specify Direction 1.

- ILocalLinearPatternFeatureData::SeedComponentArray to specify the pattern's seed components.

- ILocalLinearPatternFeatureData::D1EndCondition to specify either spacing and instances or offsetting from an up-to reference:

If explicitly setting pattern spacing and number of pattern instances, use:
- ILocalLinearPatternFeatureData::D1Spacing to specify spacing between pattern instances.
- ILocalLinearPatternFeatureData::D1TotalInstances to specify the number of pattern instances.
- ILocalLinearPatternFeatureData::D1ReverseDirection to reverse Direction 1.
- ILocalLinearPatternFeatureData::RotateInstances to rotate pattern instances. If true:
- Use ILocalLinearPatternFeatureData::RotationAngle.
- Use ILocalLinearPatternFeatureData::RotationAxis.
- Use ILocalLinearPatternFeatureData::FixedAxisOfRotation. If true: Use ILocalLinearPatternFeatureData::AlignToSeed. If true:
  Use ILocalLinearPatternFeatureData::SeedAlignmentReferencePoint.

If offsetting from an up-to reference, use:
- - ILocalLinearPatternFeatureData::D1EndRefOffset to specify the distance between the last pattern instance and the up-to reference.
  - ILocalLinearPatternFeatureData::D1EndRefReverseOffset to reverse the offset.
  - ILocalLinearPatternFeatureData::D1EndUseSpacing to specify either spacing or number of instances (one or the other, not both):
    - If true, use ILocalLinearPatternFeatureData::D1Spacing.
    - If false, use ILocalLinearPatternFeatureData::D1TotalInstances.
- All of the ILocalLinearPatternFeatureData::D2* properties to specify Direction 2 for a bidirectional linear component pattern.
- Other properties such as instances to skip and synchronize movement of flexible subassembly components.

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the linear pattern feature.

For more information, see the Linear Component Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Examples

- [Get and Set Seed Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_CSharp.htm)
- [Get and Set Seed Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VBNET.htm)
- [Get and Set Seed Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VB.htm)
- [Create Local Linear Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Linear_Pattern_Example_CSharp.htm)
- [Example on the help page of ILocalLinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILocalLinearPatternFeatureData.html)

## See Also

- `ILinearPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
