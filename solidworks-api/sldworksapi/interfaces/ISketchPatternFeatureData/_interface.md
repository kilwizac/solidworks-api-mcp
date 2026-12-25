---
type: interface
interface: ISketchPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, sketches]
---

# ISketchPatternFeatureData

Allows access to a sketch-driven pattern feature in a part.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must use IModelDocExtension::SelectByID2 to pre-select the entities needed to create the circular pattern feature.

To select the required entities, use these selection Marks:
- features = 4
- points = 32
- sketches = 64
- faces = 128
- bodies = 256

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create a sketch-driven pattern.

For more information, see the Sketch Driven Patterns topic in the SOLIDWORKS Help.

## Examples

- [Get Properties of Sketch Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Properties_of_Sketch-Pattern_Feature_Example_VB.htm)
- [Get Properties of Sketch Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Properties_of_Sketch-Pattern_Feature_Example_VBNET.htm)
- [Get Properties of Sketch Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Properties_of_Sketch-Pattern_Feature_Example_CSharp.htm)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
