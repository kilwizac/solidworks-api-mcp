---
type: interface
interface: ISketch
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch

Allows access to sketch entities and to extract information about sketch elements, the sketch orientation, and so on.

## Remarks

A sketch is typically used in part or assembly documents to generate a solid body or such subsequent features as a cut or boss. A sketch is also used in drawing documents whenever the user constructs individual lines, arcs, and so on, on a drawing sheet or in a drawing view.

## Examples

- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)
- [Delete All Constraints in Selected Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_All_Constraints_in_Selected_Sketch_Example_VB.htm)
- [Transform Sketch to Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Sketch_to_Model_Example_VB.htm)
- [Open and Exit Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_and_Exit_Sketch_Example_VB.htm)

## See Also

- `ISketchArc`
- `ISketchBlockDefinition`
- `ISketchBlockInstance`
- `ISketchContour`
- `ISketchedBendFeatureData`
- `ISketchEllipse`
- `ISketchHatch`
- `ISketchLine`
- `ISketchManager`
- `ISketchParabola`
- `ISketchPatternFeatureData`
- `ISketchPoint`
- `ISketchRegion`
- `ISketchRelation`
- `ISketchRelationManager`
- `ISketchSegment`
- `ISketchSpline`
- `ISketchText`

## Accessors

- `IBoundaryBossFeatureData.D1Curves`
- `IBoundaryBossFeatureData.D2Curves`
- `IChainPatternFeatureData.Path`
- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldPath`
- `ICurveDrivenPatternFeatureData.D1Direction`
- `ICurveDrivenPatternFeatureData.D2Direction`
- `IDomeFeatureData2.ConstraintPointOrSketch`
- `IFeature.GetSpecificFeature2`
- `ILocalCurvePatternFeatureData.D1Direction`
- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalSketchPatternFeatureData.Sketch`
- `IModelDoc2.GetActiveSketch2`
- `IModelDoc2.IGetActiveSketch2`
- `INote.GetSketch`
- `INote.IGetSketch`
- `IProfileGroupFolder.GetSketch`
- `ISheet.GetTemplateSketch`
- `ISketchBlockDefinition.GetSketch`
- `ISketchBlockInstance.GetSketch`
- `ISketchContour.Sketch`
- `ISketchHatch.GetSketch`
- `ISketchPath.GetSketch`
- `ISketchPatternFeatureData.Sketch`
- `ISketchPoint.GetSketch`
- `ISketchRegion.Sketch`
- `ISketchSegment.GetSketch`
- `ISplitLineFeatureData.Sketch`
- `IStructureSystemMemberProfile.GetSketch`
- `ISweptFlangeFeatureData.Path`
- `ISweptFlangeFeatureData.Profile`
- `IView.GetCenterLineSketch`
- `IView.GetSketch`
- `IView.IGetSketch`
- `IWrapSketchFeatureData.SourceSketch`
