---
type: interface
interface: IBody2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
---

# IBody2

Allows access to the faces on a body and the ability to create surfaces for sewing into a body object.

## Examples

- [Get Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_Example_CPlusPlus_COM.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Get Original Body from Pattern Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_VB.htm)
- [Get Original Body from Pattern Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_VBNET.htm)
- [Get Original Body from Pattern Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_CSharp.htm)
- [Display Temporary Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Temporary_Body_Example_CSharp.htm)
- [Display Temporary Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Temporary_Body_Example_VBNET.htm)
- [Display Temporary Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Temporary_Body_Example_VB.htm)

## See Also

- `IEnumBodies2`

## Accessors

- `IAttribute.GetBody`
- `IBody2.Copy`
- `IBody2.CreateBodyFromFaces`
- `IBody2.ICreateBodyFromFaces`
- `IBody2.CreateBodyFromSurfaces`
- `IBody2.ICreateTempBodyFromSurfaces`
- `IBody2.DeleteFacesMakeSheetBodies`
- `IBody2.IDeleteFacesMakeSheetBodies`
- `IBody2.ExtendSurface`
- `IBody2.IExtendSurface`
- `IBody2.GetExcessBodyArray`
- `IBody2.GetMiddleSurface`
- `IBody2.IGetMiddleSurface`
- `IBody2.GetOriginalPatternedBody`
- `IBody2.GetProcessedBody2`
- `IBody2.IGetProcessedBody`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.IGetProcessedBodyWithSelFace`
- `IBody2.GetSheetBody`
- `IBody2.IGetSheetBody`
- `IBody2.MakeOffset`
- `IBody2.OffsetPlanarWireBody`
- `IBody2.Operations2`
- `IBody2.IOperations2`
- `IBoundaryBossFeatureData.FeatureScopeBodies`
- `ICircularPatternFeatureData.FeatureScopeBodies`
- `ICircularPatternFeatureData.IGetPatternBodyArray`
- `ICircularPatternFeatureData.PatternBodyArray`
- `ICombineBodiesFeatureData.IGetBodiesToCombine`
- `ICombineBodiesFeatureData.BodiesToCombine`
- `ICombineBodiesFeatureData.MainBody`
- `IComponent2.GetBody`
- `IComponent2.IGetBody`
- `IComponent2.GetBodies3`
- `IConfiguration.GetDisplayStateBodyProperties`
- `ICoreFeatureData.TargetBody`
- `ICornerReliefFeatureData.GetBodyScope`
- `ICurve.CreateWireBody`
- `ICurveDrivenPatternFeatureData.FeatureScopeBodies`
- `ICurveDrivenPatternFeatureData.IGetPatternBodyArray`
- `ICurveDrivenPatternFeatureData.PatternBodyArray`
- `IDeleteBodyFeatureData.Bodies`
- `IDeleteBodyFeatureData.IGetBodies`
- `IEdge.CreateWireBody`
- `IEdge.GetBody`
- `IEnumBodies2.Next`
- `IExtrudeFeatureData2.FeatureScopeBodies`
- `IExtrudeFeatureData2.IGetFeatureScopeBodies`
- `IFace2.CreateSheetBody`
- `IFace2.ICreateSheetBody`
- `IFace2.CreateSheetBodyByFaceExtension`
- `IFace2.ICreateSheetBodyByFaceExtension`
- `IFace2.GetBody`
- `IFace2.IGetBody`
- `IFacet.GetBody`
- `IFeatureManager.PreIntersect`
- `IFillPatternFeatureData.FeatureScopeBodies`
- `IGraphicsBody.GetBody`
- `IIndentFeatureData.TargetBody`
- `IIntersectFeatureData.GetIntersections`
- `IIntersectFeatureData.GetIntersectionsTools`
- `ILinearPatternFeatureData.FeatureScopeBodies`
- `ILinearPatternFeatureData.IGetPatternBodyArray`
- `ILinearPatternFeatureData.PatternBodyArray`
- `ILoftFeatureData.FeatureScopeBodies`
- `ILoftFeatureData.IGetFeatureScopeBodies`
- `ILoop2.RevolvePlanarLoop`
- `ILoop2.IRevolvePlanarLoop`
- `ILoop2.SweepPlanarLoop`
- `ILoop2.ISweepPlanarLoop`
- `IMacroFeatureData.EditBodies`
- `IMacroFeatureData.IGetEditBodies`
- `IMassProperty2.SelectedItems`
- `IMeshBody.GetBody`
- `IMidSurface2.GetNextNeutralSheet`
- `IMidSurface2.IGetFirstNeutralSheet`
- `IMirrorPatternFeatureData.FeatureScopeBodies`
- `IMirrorPatternFeatureData.IGetFeatureScopeBodies`
- `IMirrorSolidFeatureData.IGetPatternBodyArray`
- `IMirrorSolidFeatureData.PatternBodyArray`
- `IModeler.CheckInterferenceBetweenTwoBodies`
- `IModeler.CreateBodiesFromSheets2`
- `IModeler.ICreateBodiesFromSheets2`
- `IModeler.CreateBrepBody3`
- `IModeler.ICreateBrepBody3`
- `IModeler.CreateExtrudedBody`
- `IModeler.CreateSheetFromFaces`
- `IModeler.ICreateSheetFromFaces`
- `IModeler.CreateSweptBody`
- `IModeler.CreateWireBody`
- `IModeler.ICreateWireBody`
- `IModeler.CheckInterference`
- `IModeler.ICheckInterference2`
- `IModeler.CreateBodyFromBox`
- `IModeler.ICreateBodyFromBox2`
- `IModeler.CreateBodyFromCone`
- `IModeler.ICreateBodyFromCone2`
- `IModeler.CreateBodyFromCyl`
- `IModeler.ICreateBodyFromCyl2`
- `IModeler.CreateBodyFromFaces2`
- `IModeler.ICreateBodyFromFaces3`
- `IModeler.CreateSheetFromSurface`
- `IModeler.ICreateSheetFromSurface2`
- `IModeler.Restore`
- `IModeler.IRestore2`
- `IMoveCopyBodyFeatureData.Bodies`
- `IMoveCopyBodyFeatureData.IGetBodies`
- `IMoveFaceFeatureData.GetEndConditionEntity`
- `IPartDoc.CreateNewBody`
- `IPartDoc.ICreateNewBody2`
- `IPartDoc.GetBodies2`
- `IPartDoc.GetRelatedBodies`
- `IPartDoc.GetRelatedSectionedBodies`
- `IPartExplodeStep.GetBodies`
- `IRevolveFeatureData2.FeatureScopeBodies`
- `IRevolveFeatureData2.IGetFeatureScopeBodies`
- `ISaveBodyFeatureData.GetSaveBodies`
- `IScaleFeatureData.Bodies`
- `IScaleFeatureData.IGetBodies`
- `ISectionViewData.SelectiveSectioningList`
- `ISectionViewData.TransparencyList`
- `ISimpleHoleFeatureData2.FeatureScopeBodies`
- `ISimpleHoleFeatureData2.IGetFeatureScopeBodies`
- `ISketchPatternFeatureData.FeatureScopeBodies`
- `ISketchPatternFeatureData.IGetPatternBodyArray`
- `ISketchPatternFeatureData.PatternBodyArray`
- `ISketchSegment.CreateWireBody`
- `ISplitBodyFeatureData.GetSplitBodies`
- `ISplitBodyFeatureData.IGetSplitBodies`
- `ISpring.BaseProfile`
- `ISpring.GetSpringBody`
- `ISpring.SectionProfile`
- `IStructureSystemMemberFeatureData.GetBody`
- `IStructureSystemMemberProfile.ProfileAlignmentObject`
- `ISurface.CreateTrimmedSheet`
- `ISurfaceCutFeatureData.FeatureScopeBodies`
- `ISurfaceCutFeatureData.IGetFeatureScopeBodies`
- `ISurfaceTrimFeatureData.IGetPiecesToKeep`
- `ISurfaceTrimFeatureData.PiecesToKeep`
- `ISweepFeatureData.FeatureScopeBodies`
- `ISweepFeatureData.IGetFeatureScopeBodies`
- `ISweepFeatureData.Profile`
- `ITablePatternFeatureData.IGetPatternBodyArray`
- `ITablePatternFeatureData.PatternBodyArray`
- `IThickenFeatureData.FeatureScopeBodies`
- `IThickenFeatureData.IGetFeatureScopeBodies`
- `IToolingSplitFeatureData.IGetCavitySurfaces`
- `IToolingSplitFeatureData.CavitySurfaces`
- `IToolingSplitFeatureData.CoreSurfaces`
- `IToolingSplitFeatureData.IGetCoreSurfaces`
- `IToolingSplitFeatureData.IGetPartingSurfaces`
- `IToolingSplitFeatureData.PartingSurfaces`
- `IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.IGetBodiesToBeTrimmed`
- `IWizardHoleFeatureData2.FeatureScopeBodies`
- `IWizardHoleFeatureData2.IGetFeatureScopeBodies`
