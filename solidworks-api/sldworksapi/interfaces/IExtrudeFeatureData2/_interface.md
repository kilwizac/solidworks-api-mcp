---
type: interface
interface: IExtrudeFeatureData2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IExtrudeFeatureData2

Allows access to an extrusion feature.

## Remarks

For extrusion features, IFeature::GetTypeName returns cut, boss, boss thin, or cut thin, depending upon the type of extrusion feature.

## Examples

- [Create Extrude Feature Using Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_CSharp.htm)
- [Create Extrude Feature Using Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VBNET.htm)
- [Create Extrude Feature Using Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VB.htm)

## See Also

- `IFeatureManager.FeatureCut2`
- `IFeatureManager.FeatureCutThin`
- `IFeatureManager.FeatureExtrusion2`
- `IFeatureManager.FeatureExtrusionThin2`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
