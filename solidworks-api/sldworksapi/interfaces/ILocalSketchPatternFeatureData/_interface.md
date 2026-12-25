---
type: interface
interface: ILocalSketchPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
---

# ILocalSketchPatternFeatureData

Allows access to a sketch-driven component pattern feature in an assembly.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the sketch-driven component pattern feature.

| To select... | Use a mark of... |
|---|---|
| Components to pattern | 1 |
| Sketch to define the pattern | 16 |
| Reference point as defined in swLocalSketchPatternReferencePoint_e | 32 |

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the local sketch-driven pattern feature.

## Availability

Listed as new in SOLIDWORKS 2015 SP0 by the release notes.

## Examples

- [Create Local Sketch-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_CSharp.htm)
- [Create Local Sketch-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VBNET.htm)
- [Create Local Sketch-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VB.htm)

## See Also

- `ISketchPatternFeatureData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
