---
type: interface
interface: IDisplayDimension
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IDisplayDimension

Represents instances of dimensions displayed in parts, assemblies, drawings and sensors.

## Remarks

You can display a SOLIDWORKS dimension more than once. For example, you can bring the base-extrude dimension into three different views on a drawing. These three dimensions are referred to as display dimensions and are represented by the DisplayDimension object in the SOLIDWORKS API. The original base-extrude dimension is represented by the Dimension object in the SOLIDWORKS API.

SOLIDWORKS stores many of the properties associated with a dimension with the underlying Dimension object. For example, you must get the Dimension object using IDisplayDimension::GetDimension to access or modify the underlying dimension value.

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)
- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)
- [Get DimXpert Display Dimensions and Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_CSharp.htm)
- [Get DimXpert Display Dimensions and Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VBNET.htm)
- [Get DimXpert Display Dimensions and Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpert_Display_Dimensions_and_Feature_Example_VB.htm)
- [Set Properties of Angular Running Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VB.htm)
- [Set Properties of Angular Running Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_VBNET.htm)
- [Set Properties of Angular Running Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Properties_of_Angular_Running_Dimension_Example_CSharp.htm)

## See Also

- `ICalloutVariable`
- `IDimensionTolerance`

## Accessors

- `IAnnotation.GetSpecificAnnotation`
- `IAnnotation.IGetSpecificAnnotation`
- `IDisplayDimension.GetNext5`
- `IDrawingDoc.AddChamferDim`
- `IDrawingDoc.IAddChamferDim`
- `IDrawingDoc.AddHoleCallout2`
- `IDrawingDoc.IAddHoleCallout2`
- `IDrawingDoc.CreateAngDim4`
- `IDrawingDoc.ICreateAngDim4`
- `IDrawingDoc.CreateDiamDim4`
- `IDrawingDoc.ICreateDiamDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
- `IEnumDisplayDimensions.Next`
- `IFeature.EnumDisplayDimensions`
- `IFeature.GetDisplayDimension`
- `IFeature.GetFirstDisplayDimension`
- `IFeature.GetNextDisplayDimension`
- `ILinearPatternFeatureData.D1EndReference`
- `ILinearPatternFeatureData.D1Axis`
- `ILinearPatternFeatureData.D2Axis`
- `ILocalLinearPatternFeatureData.D1Axis`
- `ILocalLinearPatternFeatureData.D2Axis`
- `IMacroFeatureData.GetDisplayDimensions`
- `IMacroFeatureData.IGetDisplayDimensions`
- `IMate2.DisplayDimension2`
- `IModelDoc2.AddDiameterDimension2`
- `IModelDoc2.IAddDiameterDimension2`
- `IModelDoc2.AddHorizontalDimension2`
- `IModelDoc2.IAddHorizontalDimension2`
- `IModelDoc2.AddRadialDimension2`
- `IModelDoc2.IAddRadialDimension2`
- `IModelDoc2.AddVerticalDimension2`
- `IModelDoc2.IAddVerticalDimension2`
- `IModelDocExtension.AddDimension`
- `IModelDocExtension.AddPathLengthDim`
- `IModelDocExtension.AddSpecificDimension`
- `IModelDocExtension.AddSymmetricDimension`
- `IModelDocExtension.InsertChainDimensions`
- `ISketchBlockDefinition.GetDisplayDimensions`
- `ISketchBlockDefinition.IGetDisplayDimensions`
- `ISketchManager.AddAlongXDimension`
- `ISketchManager.AddAlongYDimension`
- `ISketchManager.AddAlongZDimension`
- `ISketchRelation.GetDisplayDimension`
- `IView.GetFirstDisplayDimension5`
- `IView.GetDisplayDimensions`
- `IView.IGetDisplayDimensions`
