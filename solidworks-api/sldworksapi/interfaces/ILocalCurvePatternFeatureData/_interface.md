---
type: interface
interface: ILocalCurvePatternFeatureData
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ILocalCurvePatternFeatureData

Allows access to a curve-driven component pattern feature in an assembly.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the curve-driven component pattern feature.

| To select... | Use Mark=... |
|---|---|
| Components to pattern | 1 |
| Curve, edge, sketch, or sketch entity for Direction 1 | 2 |
| Curve, edge, sketch, or sketch entity for Direction 2 | 4 |
| Reference point (only needed if ILocalCurvePatternFeatureData::D1ReferencePoint is set to swLocalCurvePatternReferencePoint_e.swLocalCurvePatternSelectedPoint) | 32 |
| Face normal (face on which a 3D curve lies) | 64 |

After calling IFeatureManager::CreateDefinition, you can explicitly set other properties on the feature data object.

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the curve-driven component pattern feature.

For more information, see the Assemblies > Basic Component Operations > Component Patterns > Curve Driven Component Pattern topic in the SOLIDWORKS Design user-interface help.

## Availability

Listed as new in SOLIDWORKS 2015 SP0 by the release notes.

## Examples

- [Create Local Curve-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_CSharp.htm)
- [Create Local Curve-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VBNET.htm)
- [Create Local Curve-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Curve-driven_Pattern_Example_VB.htm)

## See Also

- `ICurveDrivenPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
