---
type: interface
interface: ISketchSegment
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchSegment

Provides access to functions that are common among sketch entities.

## Remarks

A SketchSegment can represent a sketch arc, line, ellipse, parabola or spline.

ISketchSegment provides functions that are generic to every type of sketch segment. For example, every sketch segment has an ID and can be programmatically selected. Therefore, the ISketchSegment interface provides functions to obtain the ID and to select the item. (For access to sketched points, see the ISketchPoint object)

## Examples

- [Get Sketch Segment Length (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_Length_Example_CPlusPlus_COM.htm)
- [Get Sketch Segment Length (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_Length_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
- [Select Chain of Entities Attached to a Sketch Segment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_CSharp.htm)
- [Select Chain of Entities Attached to a Sketch Segment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_VBNET.htm)
- [Select Chain of Entities Attached to a Sketch Segment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_VB.htm)

## Accessors

- `IBrokenOutSectionFeatureData.SketchSegment`
- `IBrokenOutSectionFeatureData.IGetSketchSegment`
- `IDetailCircle.GetProfileItems`
- `IDetailCircle.IGetProfileItems`
- `IEnumSketchSegments.Next`
- `ILayer.GetItems`
- `IMirrorComponentFeatureData.AlignmentReferences`
- `IModelDoc2.CreateArc2`
- `IModelDoc2.ICreateArc2`
- `IModelDoc2.CreateCircle2`
- `IModelDoc2.ICreateCircle2`
- `IModelDoc2.CreateCircleByRadius2`
- `IModelDoc2.ICreateCircleByRadius2`
- `IModelDoc2.CreateEllipse2`
- `IModelDoc2.ICreateEllipse2`
- `IModelDoc2.CreateEllipticalArc2`
- `IModelDoc2.ICreateEllipticalArc2`
- `IModelDoc2.CreateLine2`
- `IModelDoc2.ICreateLine2`
- `IModelDoc2.CreateSpline`
- `IModelDoc2.ICreateSpline`
- `IModelDoc2.CreateSplinesByEqnParams`
- `IModelDoc2.ICreateSplinesByEqnParams`
- `IOneBendFeatureData.FlatPatternSketchSegments`
- `IOneBendFeatureData.IFlatPatternSketchSegments`
- `IPrimaryMemberPathSegmentFeatureData.GetPathSegments`
- `IPrimaryMemberPointLengthFeatureData.DirectionReference`
- `IRevolveFeatureData2.Axis`
- `ISketch.GetSketchSegments`
- `ISketch.GetSketchTextSegments`
- `ISketchContour.GetSketchSegments`
- `ISketchContour.IGetSketchSegments`
- `ISketchManager.CreateFillet`
- `ISketchManager.CreateSpline3`
- `ISketchManager.CreateSplinesByEqnParams2`
- `ISketchPath.GetSketchSegments`
- `ISketchPath.IGetSketchSegments`
- `ISMGussetFeatureData.ReferenceLine`
- `IStructuralMemberFeatureData.GetPathSegmentAt`
- `IStructuralMemberFeatureData.GetSketchSegments`
- `IStructuralMemberFeatureData.IGetPathSegments`
- `IStructuralMemberFeatureData.PathSegments`
- `IStructureSystemMemberProfile.ProfileAlignmentObject`
- `IView.GetBendLines`
- `IView.IGetBendLines`
- `IWrapSketchFeatureData.PullDirection`
