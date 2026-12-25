---
type: interface
interface: IFillPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IFillPatternFeatureData

Allows access to a fill pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the fill pattern feature.

| Use IModelDocExtension::SelectByID2 to select... | For the Fill Pattern's... | Using Mark... |
|---|---|---|
| Sketch, face, planar curve on a face, or coplanar faces | Fill boundary | 16384 |
| Direction reference (e.g., edge or axis) | Pattern direction (if not selected, SOLIDWORKS chooses a direction reference appropriate for the specified layout) | 1 |
| Vertex or sketch point | Location of the pattern seed instance (if a point is not selected, the pattern seed instance is placed at the center of the fill boundary region) | 3 |
| Features | Pattern objects | 4 |
| Faces | Pattern objects | 5 |
| Bodies | Pattern objects | 6 |

After calling IFeatureManager::CreateDefinition, you can explicitly set other properties on the feature data object. You can also initialize:
- IFillPatternFeatureData::PatternLayoutType
- IFillPatternFeatureData::LayoutSpacingType
- IFillPatternFeatureData::FeaturesToPatternType
- IFillPatternFeatureData::GeometryPattern
- IFillPatternFeatureData::LoopSpacing (for all PatternLayoutTypes except swPatternLayoutType_e.swPatternLayoutPerforation)
- Depending on the settings above, other properties might need to be initialized.

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the fill pattern feature.

For all pattern layouts except swPatternLayoutType_e.swPatternLayoutPerforation, the fill pattern is created by positioning a pattern seed instance within the fill boundary and copying the pattern in concentric loops about the seed instance.

See the Fill Pattern PropertyManager topic in the SOLIDWORKS Help for more information about fill pattern features.

## Availability

Listed as new in SOLIDWORKS 2014 SP0 by the release notes.

## Examples

- [Create Fill Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Fill_Pattern_Example_CSharp.htm)
- [Example on the help page of IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
