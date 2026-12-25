---
type: interface
interface: ICurveDrivenPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ICurveDrivenPatternFeatureData

Allows access to a curve-driven pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the curve-driven pattern feature.

| To select... | Use Mark=... |
|---|---|
| Features to pattern | 4 |
| Direction 1 entity (2D/3D curve, edge, sketch, or sketch entity) | 1 |
| Direction 2 entity (2D/3D curve, edge, sketch, or sketch entity) | 2 |
| Face normal (face on which the Direction 1 3D curve lies); needed only when ICurveDrivenPatternFeatureData::D1AlignmentMethod is set to swCurveDrivenPatternAlignment_e.swCurvePatternTangentToCurve and Direction 1 is a 3D curve entity | 1024 |

After calling IFeatureManager::CreateDefinition, you can explicitly set other properties on the feature data object.

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the curve-driven pattern feature.

For more information about curve-driven pattern features, see the Parts and Features > Features > Patterns and Mirroring > Types of Patterns > Curve Driven Patterns and the Curve Driven Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Examples

- [Create and Access Curve-driven Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_CSharp.htm)
- [Create and Access Curve-driven Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_VBNET.htm)
- [Create and Access Curve-driven Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_VB.htm)

## See Also

- `ILocalCurvePatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
