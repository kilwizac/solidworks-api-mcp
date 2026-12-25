---
type: interface
interface: ISketchPoint
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchPoint

Provides access to sketch point entities.

## Remarks

The ISketchPoint object provides access to sketch points while the ISketchSegment object provides access to sketch arcs, lines, ellipses, parabolas, and splines and their corresponding ISketchArc, ISketchEllipse, ISketchLine, ISketchParabola, ISketchText, and ISketchSpline interfaces.

## Examples

- [Get Sketch Points and Sketch Point IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_and_Their_Persistent_IDs_Example_VB.htm)
- [Get Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_Example_VB.htm)
- [Get x,y,z Locations of Points in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_x,y,z_Locations_of_Points_in_Sketch_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
- [Get Sketch Relations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VB.htm)
- [Get Sketch Relations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VBNET.htm)
- [Get Sketch Relations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_CSharp.htm)

## See Also

- `ISketch.MergePoints`
- `IEnumSketchPoints`
- `IRefPoint`

## Accessors

- `IChainPatternFeatureData.Group1PathLink1`
- `IChainPatternFeatureData.Group1PathLink2`
- `IChainPatternFeatureData.Group2PathLink1`
- `IChainPatternFeatureData.Group2PathLink2`
- `ICoincidentMateFeatureData.EntitiesToMate`
- `IConcentricMateFeatureData.EntitiesToMate`
- `IDomeFeatureData2.ConstraintPointOrSketch`
- `IEnumSketchPoints.Next`
- `IFillPatternFeatureData.SeedFeatureCenter`
- `IHingeMateFeatureData.EntitiesToMate`
- `IHoleSeriesFeatureData2.GetSketchPoints`
- `IHoleSeriesFeatureData2.IGetSketchPoints`
- `ILayer.GetItems`
- `ILocalSketchPatternFeatureData.SelectedPoint`
- `IModelDoc2.CreatePoint2`
- `IModelDoc2.ICreatePoint2`
- `IMoveCopyBodyFeatureData.TransformReferenceEntity`
- `IMoveCopyBodyFeatureData.TranslateToVertex`
- `IPartialEdgeFilletData.ReferenceOffsetEnd`
- `IPartialEdgeFilletData.ReferenceOffsetStart`
- `IPrimaryMemberPointLengthFeatureData.EndPoint`
- `IPrimaryMemberPointLengthFeatureData.GetPoints`
- `ISecondaryMemberUpToMembersFeatureData.GetFromPoint`
- `ISecondaryMemberUpToMembersFeatureData.GetPointMemberPairs`
- `ISketch.GetSketchPoints2`
- `ISketchArc.GetCenterPoint2`
- `ISketchArc.IGetCenterPoint2`
- `ISketchArc.GetEndPoint2`
- `ISketchArc.IGetEndPoint2`
- `ISketchArc.GetStartPoint2`
- `ISketchArc.IGetStartPoint2`
- `ISketchEllipse.GetCenterPoint2`
- `ISketchEllipse.IGetCenterPoint2`
- `ISketchEllipse.GetEndPoint2`
- `ISketchEllipse.IGetEndPoint2`
- `ISketchEllipse.GetMajorPoint2`
- `ISketchEllipse.IGetMajorPoint2`
- `ISketchEllipse.GetMinorPoint2`
- `ISketchEllipse.IGetMinorPoint2`
- `ISketchEllipse.GetStartPoint2`
- `ISketchEllipse.IGetStartPoint2`
- `ISketchLine.GetEndPoint2`
- `ISketchLine.IGetEndPoint2`
- `ISketchLine.GetStartPoint2`
- `ISketchLine.IGetStartPoint2`
- `ISketchParabola.GetApexPoint2`
- `ISketchParabola.IGetApexPoint2`
- `ISketchParabola.GetEndPoint2`
- `ISketchParabola.IGetEndPoint2`
- `ISketchParabola.GetFocalPoint2`
- `ISketchParabola.IGetFocalPoint2`
- `ISketchParabola.GetStartPoint2`
- `ISketchParabola.IGetStartPoint2`
- `ISketchPatternFeatureData.ReferencePoint`
- `ISketchSlot.GetCenterPointHandle`
- `ISketchSlot.GetSlotPoints`
- `ISMGussetFeatureData.ReferencePoint`
- `IStructuralMemberFeatureData.GetConnectionPoints`
- `IStructuralMemberFeatureData.IGetConnectionPoints`
- `IStructuralMemberFeatureData.LocateProfilePoint`
- `IStructuralMemberGroup.LocateProfilePoint`
- `IStructureSystemMemberProfile.PiercePointSelectionObject`
- `ISurfaceFlattenFeatureData.FixPointVertex`
- `ISymmetricMateFeatureData.EntitiesToMate`
- `ITabAndSlotGroupData.SelectionEndReferencePoint`
- `ITabAndSlotGroupData.SelectionStartReferencePoint`
- `ITablePatternFeatureData.ReferencePoint`
- `IUniversalJointMateFeatureData.JointPoint`
- `IWizardHoleFeatureData2.GetSketchPoints`
- `IWizardHoleFeatureData2.IGetSketchPoints`
- `IWrapSketchFeatureData.PullDirection`
