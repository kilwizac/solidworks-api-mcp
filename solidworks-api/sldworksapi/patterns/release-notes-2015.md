---
type: pattern
title: Release Notes 2015
categories: [documents]
---

# Release Notes 2015

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2015.

- Add-ins created and accessed from the Menu Bar in previous versions of SOLIDWORKS now appear and are accessed from the Tools menu. Any new add-in that attempts to create a menu on the Menu Bar will also now appear and be accessed from the Tools menu.
- Starting with SOLIDWORKS 2015, third-party data stored in SOLIDWORKS files cannot be externally read or written by standard structured storage or compound file techniques. To read or write third-party data, use the methods and events in the SOLIDWORKS API. See Third-party Data in SOLIDWORKS Files for details.
- Service Pack 4
- Service Pack 3
- Service Pack 2
- Service Pack 1
- Service Pack 0

## Service Pack 4

### New properties

#### ICircularPatternFeatureData Interface

- ICircularPatternFeatureData::BodyPattern

#### ICurveDrivenPatternFeatureData Interface

- ICurveDrivenPatternFeatureData::BodyPattern

#### ILinearPatternFeatureData Interface

- ILinearPatternFeatureData::BodyPattern

#### ISketchPatternFeatureData Interface

- ISketchPatternFeatureData::BodyPattern

## Service Pack 3

### New methods

#### IDimensionTolerance Interface

- IDimensionTolerance::GetMaxValue2 (obsoletes IDimensionTolerance::GetMaxValue)
- IDimensionTolerance::GetMinValue2 (obsoletes IDimensionTolerance::GetMinValue)

### Obsolete methods

#### IDimensionTolerance Interface

- IDimensionTolerance::GetMaxValue (superseded by IDimensionTolerance::GetMaxValue2)
- IDimensionTolerance::GetMinValue2 (superseded by IDimensionTolerance::GetMinValue2)

## Service Pack 2

### New method

#### ISectionViewData Interface

- ISectionViewData::GetDynamicCenterTransform

## Service Pack 1

- New methods, properties, and delegates
- Obsoleted methods, properties, and delegates

### New methods, properties, and delegates

#### IAnnotation Interface

- IAnnotation::CanShowInAnnotationView
- IAnnotation::CanShowInMultipleAnnotationViews
- IAnnotation::GetFlipPlaneTransform

#### IAnnotationView Interface

- IAnnotationView::FlatPatternView
- IAnnotationView::GetAnnotations2 (obsoletes IAnnotationView::Annotations and IAnnotationView::IGetAnnotations)

#### IEnvironment Interface

- IEnvironment:GetSymArcs2 (obsoletes IEnvironment::GetSymArcs and IEnvironment::IGetSymArcs)

### Obsoleted methods, properties, and delegates

#### IAnnotationView Interface

- IAnnotationView::Annotations and IAnnotationView::IGetAnnotations (superseded by IAnnotationView::GetAnnotations2)

#### IEnvironment Interface

- IEnvironment::GetSymArcs and IEnvironment::IGetSymArcs (superseded by IEnvironment::GetSymArcs2)

## Service Pack 0

- New functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted interfaces, methods, properties, and delegates

### New functionality

Major enhancements are:
- Support for:
  - getting an unpacked array of native SOLIDWORKS Dispatch-based objects of the same data type and returning a packed Variant SafeArray to use in methods that require passing a packed Variant SafeArray.
  - getting a packed Variant SafeArray and returning an unpacked array of native SOLIDWORKS Dispatch-based objects of the same data type.
  - getting a Variant SafeArray and returning the number of SafeArray objects in the Variant SafeArray and their data type.
  - getting and putting a value in a Variant SafeArray of the same data type.
- See ISldWorks::GetSafeArrayUtility and ISafeArrayUtility.
- Support for surface-flatten features. See ISurfaceFlattenFeatureData and IFeatureManager::InsertFlattenSurface.
- Support for extracting Scanto3D information. See IModelDocExtension::GetScanto3D and IScanto3D.
- Support for scenes. See IConfiguration::GetScene and ISwScene.
- Specify end condition and offset distance when creating a Move Face feature. See IFeatureManager::InsertMoveFace3.
- Get various properties of a display state in a configuration. See IConfiguration::GetDisplayStateComponentProperties, IConfiguration::GetDisplayStateComponentVisibility, IConfiguration::GetDisplayStateFeatureProperties, IConfiguration::GetDisplayStateBodyProperties, IConfiguration::GetDisplayStateFaceProperties, IConfiguration::GetDisplayStateProperties.
- Automatically detect the axis for an angle mate. See IAssemblyDoc::AutoAngleAxis.
- Get or set the method for sorting BOM tables. See IBomTableSortData::SortMethod.
- Specify display dimension text direction when creating display dimensions. See IModelDocExtension::AddDimension.
- Specify more options when inserting a gusset feature using pre-selected entities of a sheet metal part. See IFeatureManager::InsertSheetMetalGussetFeature3, ISMGussetFeatureData::OverrideDocSettings, ISMGussetFeatureData::ShowCenter, and ISMGussetFeatureData::ShowProfile.
- Get or set whether to:
  - save all files to the root directory of the Pack and Go destination folder. See IPackAndGo::FlattenToSingleFolder.
  - include SOLIDWORKS Toolbox components in Pack and Go. See IPackAndGo::IncludeToolboxComponents.
- Insert a variable pattern feature and allow access to its feature data. See IFeatureManager::FeatureAdvancedTableDrivenPattern and IDimPatternFeatureData.
- Get or set pattern elements. See ICircularPatternFeatureData::PatternElement, ILinearPatternFeatureData::PatternElement, ISketchPatternFeatureData::PatternElement, ICurveDrivenPatternFeatureData::PatternElement, and IFillPatternFeatureData::PatternElement.
- Specify offsets when inserting a linear-pattern feature. See IFeatureManager::FeatureLinearPattern4.
- Get or set sunlight advanced properties, get sunlight information, and update sunlight. See IModelDocExtension::GetSunLightAdvancedPropertyValues, IModelDocExtension::SetSunLightAdvancedPropertyValues, IModelDocExtension::SunLightInformation, and IModelDocExtension::UpdateSunLight.
- Get or set the components and transforms for interferences. See IInterferenceDetectionMgr::UseTransform, IInterferenceDetectionMgr::GetComponentsAndTransforms, and IInterferenceDetectionMgr::SetComponentsAndTransforms.
- Specify more document printing options. See IModelDocExtension::GetPrintSpecification, IModelDocExtension::PrintOut4, and IPrintSpecification.
- Get or set how to replace components when keeping missing items in BOM features. See IBomFeature::KeepReplacedCompOption.
- Create and access local curve- and sketch-driven patterns. See IFeatureManager::FeatureLocalCurveDrivenPattern, ILocalCurvePatternFeatureData, IFeatureManager::FeatureLocalSketchDrivenPattern, and ILocalSketchPatternFeatureData.
- Get type of body folder cut list. See IBodyFolder::GetCutListType.
- Get or set whether to automatically update the body folder cut list. See IBodyFolder::GetAutomaticUpdate and IBodyFolder::SetAutomaticUpdate.
- Get or set whether to display a Model Break View in a drawing. See IView::IsModelBreakState and IView::ShowModelBreakState.
- Get the names and number of Model Break Views in the current configuration of the active model and get whether to show or hide a Model Break View. See IModelDocExtension::GetModelBreakViewNames and IModelDocExtension::ShowModelBreakView.
- Specify more options when mirroring components in an assembly. See IAssemblyDoc::MirrorComponents2.
- Add a width mate to an assembly. See IAssemblyDoc::AddMate5.
- Specify whether to print a specified layer when printing a drawing document. See IDrawingDoc::CreateLayer2 and ILayer::Printable.
- Get a feature's folder. See IFeatureManager::FeatureFolderLocation.
- Move a feature to another location in the FeatureManager design tree of a part or assembly. See IModelDocExtension::ReorderFeature.
- Specify whether to unlock configurations when moving the freeze bar. See IFeatureManager::EditFreeze2 and IFeature::MoveFreezeBarTo2.
- Get or set whether to display rebuild indicators on parts that have out-of-date frozen features. See IModelDocExtension::ShowPartRebuildIndicators.
- Get all of the bodies that will result from splitting a part. See IFeatureManager::PreSplitBody2.
- Modify a split-body feature by changing its split bodies. See ISplitBodyFeatureData::SetSpitBodies2.
- Specify more options when editing a mate in an assembly. See IAssemblyDoc::EditMate3.
- Get or set whether to scale draft edges when printing drawings in high quality. See IPageSetup::ScaleDraftEdges.
- Specify type of decimal rounding in display dimensions. See IDisplayDimension::SetDual2 and IDisplayDimension::SetUnits2.
- Support for intersect features. See IIntersectFeatureData, IFeatureManager::PreIntersect, and IFeatureManager::PostIntersect.
- Specify whether to keep or delete bodies in a multibody part. See IFeatureManager::InsertDeleteBody2 and IDeleteBodyFeatureData::KeepBodies.
- Support for 3D Views in parts and assemblies. See IView3D, IModelDocExtension::Capture3DView, IModelDocExtension::Get3DView, IModelDocExtension::Get3DViewCount, IModelDocExtension::Get3DViewNames, IModelDocExtension::Get3DViews, and IModelDocExtension::Refresh3DViews.
- Divide a sketch segment into equally spaced sketch segments or points. See ISketchSegment::EqualSegment.
- Get the display dimension object for a:
  - specified pattern property. See IFeature::GetDisplayDimension.
  - sketch relation. See ISketchRelation::GetDisplayDimension.
- Get the sketch segments that define the path of a structural member body. See IStructuralMemberFeatureData::GetSketchSegments.
- Specify more properties when creating a weldment gusset. See IFeatureManager::InsertGussetFeature3.
- Get or set whether to use the aspect ratio of the SOLIDWORKS view for PhotoView preview and final renders. See IRayTraceRendererOptions::UseSolidWorksViewAspectRatio.
- Support for 64-bit add-in callbacks. See ISldWorks::SetAddinCallbackInfo2.
- Get whether:
  - to display annotations in 2D. See IAnnotationView::Always2D.
  - an annotation view is assigned to a 3D View. See IAnnotationView::UnassignedView.
  - annotations are shown in an annotation view. See IAnnotationView::IsShown.
- Specify zones when creating or modifying drawing sheets. See IDrawingDoc::NewSheet4 and IDrawingDoc::SetupSheet6.
- Flip an angle dimension to its vertically opposite or explementary angle. See IDisplayDimension::VerticallyOppositeAngle and IDisplayDimension::ExplementaryAngle.
- Support for spline leaders on notes. See INote::GetLeaderNumPointsAt.
- Specify revision symbol shapes and whether to automatically update zone cells when inserting a revision table in a drawing view. See ISheet::InsertRevisionTable2.
- Get and set the end condition, offset distance, and entities of a translated Move Face feature. See IMoveFaceFeatureData::EndCondition, IMoveFaceFeatureData::GetEndConditionEntity, IMoveFaceFeatureData::GetFromEntity, IMoveFaceFeatureData::OffsetDistance, IMoveFaceFeatureData::SetEndConditionEntity, and IMoveFaceFeatureData::SetFromEntity.
- Insert a cosmetic weld bead using either weld geometry or a weld path. See IFeatureManager::InsertCosmeticWeldBead2, ICosmeticWeldBeadFeatureData::GetEntitiesWeldFrom, ICosmeticWeldBeadFeatureData::GetEntitiesWeldPath, ICosmeticWeldBeadFeatureData::GetEntitiesWeldTo, ICosmeticWeldBeadFeatureData::SetEntitiesWeldFrom, ICosmeticWeldBeadFeatureData::SetEntitiesWeldPath, and ICosmeticWeldBeadFeatureData::SetEntitiesWeldTo.
- Transfer sheet-metal and flat-pattern information from the original sheet-metal part to the mirrored part and enable editing of the sheet-metal definition in the mirrored part. See IMirrorPartFeatureData::SheetMetalInformation and IMirrorPartFeatureData::UnlockedProperties.
- Get or set in section views whether to:
  - exclude slice section bodies. See IDrSection::ExcludeSliceSectionBodies.
  - display surface bodies. See IDrSection::DisplaySurfaceBodies.
- Get whether the SOLIDWORKS startup process, including loading all startup add-ins, has completed. See ISldWorks::StartupProcessCompleted.
- Get the normal to the plane of a display data arrow head. See IDisplayData::GetArrowHeadAtIndex2.
- Get the selection specification for a selected object. See ISelectionMgr::GetSelectByIdSpecification and ISelectionMgr::GetSelectionSpecification.
- Create full symmetrical angular dimensions. See IModelDocExtension::AddSymmetricDimension.
- Get conical surface reference direction parameters. See ISurface::ConeParams2.
- Get or set the display states in which a specified appearance is applied, get the appearances applied in specified display states, and get whether a model, component, face, body, or feature has an appearance. See:
  - IRenderMaterial::GetLinkedDisplayStates
  - IRenderMaterial::SetLinkedDisplayStates
  - IModelDocExtension::GetRenderMaterialsCount2
  - IModelDocExtension::GetRenderMaterials2
  - IComponent2::GetRenderMaterialsCount2
  - IComponent2::GetRenderMaterials2
  - IModelDocExtension::HasMaterialPropertyValues
  - IComponent2::HasMaterialPropertyValues
  - IFace2::HasMaterialPropertyValues
  - IBody2::HasMaterialPropertyValues
  - IFeature::HasMaterialPropertyValues.
- Specify more properties when creating a structural member end cap. See:
  - IFeatureManager::InsertEndCapFeature3
  - IEndCapFeatureData::DepthDistance
  - IEndCapFeatureData::IsEndCapInward
  - IEndCapFeatureData::UseCornerTreatment
  - IEndCapFeatureData::UseReverse.
- Support for asymmetric fillets. See:
  - IFeatureManager::FeatureFillet3
  - ISimpleFilletFeatureData2::AsymmetricFillet
  - ISimpleFilletFeatureData2::DefaultDistance
  - ISimpleFilletFeatureData2::GetDistance
  - ISimpleFilletFeatureData2::SetDistance
  - IVariableFilletFeatureData2::GetControlPointDistanceAtIndex
  - IVariableFilletFeatureData2::GetDistance
  - IVariableFilletFeatureData2::SetControlPointDistanceAtIndex
  - IVariableFilletFeatureData2::SetDistance
  - IVariableFilletFeatureData2::AsymmetricFillet
  - IVariableFilletFeatureData2::DefaultDistance.
- Specify more properties when creating cosmetic threads. See:
  - IFeatureManager::InsertCosmeticThread3
  - ICosmeticThreadFeatureData::ConfigurationNames
  - ICosmeticThreadFeatureData::ConfigurationOption
  - ICosmeticThreadFeatureData::EndCondition
  - ICosmeticThreadFeatureData::Size
  - ICosmeticThreadFeatureData::Standard
  - ICosmeticThreadFeatureData::StandardType
  - ICosmeticThreadFeatureData::StartFromFacePlane.
- Modify variable-pitch helix features. See:
  - IHelixFeatureData::AddLastRecord
  - IHelixFeatureData::DeleteRecord
  - IHelixFeatureData::GetRegionParameterAtIndex
  - IHelixFeatureData::InsertRecord
  - IHelixFeatureData::PitchCount
  - IHelixFeatureData::SetRegionParameterAtIndex
  - IHelixFeatureData::VariablePitch.

### New interfaces

#### IDimPatternFeatureData Interface

- IDimPatternFeatureData::AccessSelections
- IDimPatternFeatureData::GetControllingDimensionCount
- IDimPatternFeatureData::GetControllingDimensionName
- IDimPatternFeatureData::GetInstanceCount
- IDimPatternFeatureData::GetInstanceDimensionName
- IDimPatternFeatureData::GetInstanceIndex
- IDimPatternFeatureData::GetInstanceNameByIndex
- IDimPatternFeatureData::GetInstanceSuppressStateByIndex
- IDimPatternFeatureData::GetInstanceSuppressStateByName
- IDimPatternFeatureData::GetTableRowIndex
- IDimPatternFeatureData::ReleaseSelectionAccess
- IDimPatternFeatureData::SetInstanceDimensionValue
- IDimPatternFeatureData::SetInstanceSuppressStateByIndex
- IDimPatternFeatureData::SetInstanceSuppressStateByName

#### IIntersectFeatureData Interface

- IIntersectFeatureData::AccessSelections
- IIntersectFeatureData::CapPlanar
- IIntersectFeatureData::Consume
- IIntersectFeatureData::GetIntersections
- IIntersectFeatureData::GetIntersectionsCount
- IIntersectFeatureData::GetIntersectionsTools
- IIntersectFeatureData::GetIntersectionsToolsCount
- IIntersectFeatureData::Merge
- IIntersectFeatureData::ReleaseSelectionAccess
- IIntersectFeatureData::SetIntersections
- IIntersectFeatureData::SetIntersectionsTools

#### ILocalCurvePatternFeatureData Interface

- ILocalCurvePatternFeatureData::AccessSelections
- ILocalCurvePatternFeatureData::D1AlignmentMethod
- ILocalCurvePatternFeatureData::D1CurveMethod
- ILocalCurvePatternFeatureData::D1Direction
- ILocalCurvePatternFeatureData::D1InstanceCount
- ILocalCurvePatternFeatureData::D1IsEqualSpaced
- ILocalCurvePatternFeatureData::D1ReferencePoint
- ILocalCurvePatternFeatureData::D1ReverseDirection
- ILocalCurvePatternFeatureData::D1Spacing
- ILocalCurvePatternFeatureData::D2Direction
- ILocalCurvePatternFeatureData::D2InstanceCount
- ILocalCurvePatternFeatureData::D2IsEqualSpaced
- ILocalCurvePatternFeatureData::D2PatternSeedOnly
- ILocalCurvePatternFeatureData::D2ReverseDirection
- ILocalCurvePatternFeatureData::D2Spacing
- ILocalCurvePatternFeatureData::Dir2Specified
- ILocalCurvePatternFeatureData::GetPatternComponentCount
- ILocalCurvePatternFeatureData::GetSkippedItemCount
- ILocalCurvePatternFeatureData::GetTransform
- ILocalCurvePatternFeatureData::PatternComponentArray
- ILocalCurvePatternFeatureData::ReleaseSelectionAccess
- ILocalCurvePatternFeatureData::SelectedPoint
- ILocalCurvePatternFeatureData::SkippedItemArray

#### ILocalSketchPatternFeatureData Interface

- ILocalSketchPatternFeatureData::AccessSelections
- ILocalSketchPatternFeatureData::GetBasePoint
- ILocalSketchPatternFeatureData::GetPatternComponentCount
- ILocalSketchPatternFeatureData::GetReferencePointType
- ILocalSketchPatternFeatureData::GetSkippedItemCount
- ILocalSketchPatternFeatureData::GetTransform
- ILocalSketchPatternFeatureData::PatternComponentArray
- ILocalSketchPatternFeatureData::ReferencePoint
- ILocalSketchPatternFeatureData::ReleaseSelectionAccess
- ILocalSketchPatternFeatureData::SelectedPoint
- ILocalSketchPatternFeatureData::Sketch
- ILocalSketchPatternFeatureData::SkippedItemArray

#### IPrintSpecification Interface

- IPrintSpecification::AddPrintRange
- IPrintSpecification::Collate
- IPrintSpecification::ConvertToHighQuality
- IPrintSpecification::CurrentSheet
- IPrintSpecification::FromScale
- IPrintSpecification::NumberOfCopies
- IPrintSpecification::PrintBackground
- IPrintSpecification::PrintCrossHatchOnOutOfDateViews
- IPrintSpecification::PrinterQueue
- IPrintSpecification::PrintFile
- IPrintSpecification::PrintRange
- IPrintSpecification::PrintToFile
- IPrintSpecification::PrintWhiteItemsBlack
- IPrintSpecification::ResetPrintRange
- IPrintSpecification::RestoreDefaults
- IPrintSpecification::ScaleMethod
- IPrintSpecification::SheetCount
- IPrintSpecification::ToScale
- IPrintSpecification::XOrigin
- IPrintSpecification::YOrigin

#### ISafeArrayUtility Interface

- ISafeArrayUtility::GetBoolean
- ISafeArrayUtility::GetBstr
- ISafeArrayUtility::GetByte
- ISafeArrayUtility::GetDispatch
- ISafeArrayUtility::GetDouble
- ISafeArrayUtility::GetInfo
- ISafeArrayUtility::GetLong
- ISafeArrayUtility::GetLongLong
- ISafeArrayUtility::GetShort
- ISafeArrayUtility::GetUNKNOWN
- ISafeArrayUtility::PackVariant
- ISafeArrayUtility::PutBoolean
- ISafeArrayUtility::PutBstr
- ISafeArrayUtility::PutByte
- ISafeArrayUtility::PutDispatch
- ISafeArrayUtility::PutDouble
- ISafeArrayUtility::PutLong
- ISafeArrayUtility::PutLongLong
- ISafeArrayUtility::PutShort
- ISafeArrayUtility::PutUNKNOWN
- ISafeArrayUtility::UnPackVariant

#### IScanto3D Interface

- IScanto3D::GetMeshCount
- IScanto3D::GetMeshDataAtIndex
- IScanto3D::GetMeshDataCountAtIndex

#### ISurfaceFlattenFeatureData Interface

- ISurfaceFlattenFeatureData::AccessSelections
- ISurfaceFlattenFeatureData::AccuracyFactor
- ISurfaceFlattenFeatureData::Faces
- ISurfaceFlattenFeatureData::FixPointVertex
- ISurfaceFlattenFeatureData::GuideEdges
- ISurfaceFlattenFeatureData::KeepInternalControlCurves
- ISurfaceFlattenFeatureData::ReleaseSelectionAccess

#### ISwScene Interface

- ISwScene::AccurateEnvLighting
- ISwScene::AspectRatio
- ISwScene::BackgroundBottomGradientColor
- ISwScene::BackgroundBrightness
- ISwScene::BackgroundEnvImage
- ISwScene::BackgroundImage
- ISwScene::BackgroundTopGradientColor
- ISwScene::BackgroundType
- ISwScene::DeleteFloorAppearance
- ISwScene::EnvironmentRotation
- ISwScene::EnvironmentSize
- ISwScene::FitToSWWindow
- ISwScene::FixedAspectRatio
- ISwScene::FlattenFloor
- ISwScene::FloorAlignment
- ISwScene::FloorAutoSize
- ISwScene::FloorDepth
- ISwScene::FloorDirection
- ISwScene::FloorOffset
- ISwScene::FloorOffsetDirection
- ISwScene::FloorReflections
- ISwScene::FloorRotation
- ISwScene::FloorSelection
- ISwScene::FloorShadows
- ISwScene::FloorWidth
- ISwScene::GetFloorNormal
- ISwScene::GetP2SFileName
- ISwScene::HorizonHeight
- ISwScene::KeepBackground
- ISwScene::Modify
- ISwScene::OffsetToGeometry
- ISwScene::RenderingBrightness
- ISwScene::SceneReflectivity

#### IView3D Interface

- IView3D::Activate
- IView3D::AnnotationViews
- IView3D::ConfigurationName
- IView3D::Deactivate
- IView3D::DisplayMode
- IView3D::DisplayState
- IView3D::ModelBreakViewName
- IView3D::Name
- IView3D::Rotation
- IView3D::Scale
- IView3D::Translation

### New methods, properties, and delegates

#### IAnnotation Interface

- IAnnotation::GetPlane

#### IAnnotationView Interface

- IAnnotationView::Always2D
- IAnnotationView::IsShown
- IAnnotationView::UnassignedView

#### IAssemblyDoc Interface

- IAssemblyDoc::AddMate5 (obsoletes IAsssemblyDoc::AddMate4)
- IAssemblyDoc::AutoAngleAxis

- IAssemblyDoc::EditMate3 (obsoletes IAssemblyDoc::EditMate2)
- IAssemblyDoc::MirrorComponents2 (obsoletes IAssemblyDoc::MirrorComponents)

#### IBody2 Interface

- IBody2::HasMaterialPropertyValues

#### IBodyFolder Interface

- IBodyFolder::GetAutomaticUpdate
- IBodyFolder::GetCutListType
- IBodyFolder::SetAutomaticUpdate

#### IBomFeature Interface

- IBomFeature::KeepReplacedCompOption

#### IBomTableSortData Interface

- IBomTableSortData::SortMethod

#### ICircularPatternFeatureData Interface

- ICircularPatternFeatureData::PatternElement

#### IComponent2 Interface

- IComponent2::GetRenderMaterials2 (obsoletes IComponent2::GetRenderMaterials and IComponent2::IGetRenderMaterials)
- IComponent2::GetRenderMaterialsCount2 (obsoletes IComponent2::GetRenderMaterialsCount)
- IComponent2::HasMaterialPropertyValues

#### IConfiguration Interface

- IConfiguration::GetDisplayStateBodyProperties
- IConfiguration::GetDisplayStateComponentProperties
- IConfiguration::GetDisplayStateComponentVisibility
- IConfiguration::GetDisplayStateFaceProperties
- IConfiguration::GetDisplayStateFeatureProperties
- IConfiguration::GetDisplayStateProperties
- IConfiguration::GetScene

#### ICosmeticThreadFeatureData Interface

- ICosmeticThreadFeatureData::ConfigurationNames
- ICosmeticThreadFeatureData::ConfigurationOption
- ICosmeticThreadFeatureData::EndCondition
- ICosmeticThreadFeatureData::Size
- ICosmeticThreadFeatureData::Standard
- ICosmeticThreadFeatureData::StandardType
- ICosmeticThreadFeatureData::StartFromFacePlane

#### ICosmeticWeldBeadFeatureData Interface

- ICosmeticWeldBeadFeatureData::GetEntitiesWeldFrom (obsoletes ICosmeticWeldBeadFeatureData::GetEntities)
- ICosmeticWeldBeadFeatureData::GetEntitiesWeldPath
- ICosmeticWeldBeadFeatureData::GetEntitiesWeldTo (obsoletes ICosmeticWeldBeadFeatureData::GetEntities)
- ICosmeticWeldBeadFeatureData::SetEntitiesWeldFrom (obsoletes ICosmeticWeldBeadFeatureData::SetEntities)
- ICosmeticWeldBeadFeatureData::SetEntitiesWeldPath
- ICosmeticWeldBeadFeatureData::SetEntitiesWeldTo (obsoletes ICosmeticWeldBeadFeatureData::SetEntities)

#### ICurveDrivenPatternFeatureData Interface

- ICurveDrivenPatternFeatureData::PatternElement

#### IDeleteBodyFeatureData Interface

- IDeleteBodyFeatureData::KeepBodies

#### IDetailCircle Interface

- IDetailCircle::GetLabelPosition
- IDetailCircle::SetLabelPosition

#### IDisplayData Interface

- IDisplayData::GetArrowHeadAtIndex2 (obsoletes IDisplayData::GetArrowHeadAtIndex)

#### IDisplayDimension Interface

- IDisplayDimension::ExplementaryAngle
- IDisplayDimension::IsReferenceDim
- IDisplayDimension::SetDual2 (obsoletes IDisplayDimension::SetDual)
- IDisplayDimension::SetUnits2 (obsoletes IDisplayDimension::SetUnits)
- IDisplayDimension::VerticallyOppositeAngle

#### IDrawingDoc Interface

- IDrawingDoc::CreateLayer2 (obsoletes IDrawingDoc::CreateLayer)
- IDrawingDoc::NewSheet4 (obsoletes IDrawingDoc::NewSheet3)
- IDrawingDoc::SetupSheet6 (obsoletes IDrawingDoc::SetupSheet5)

#### IDrSection Interface

- IDrSection::DisplaySurfaceBodies
- IDrSection::ExcludeSliceSectionBodies

#### IEndCapFeatureData Interface

- IEndCapFeatureData::DepthDistance
- IEndCapFeatureData::IsEndCapInward
- IEndCapFeatureData::UseCornerTreatment
- IEndCapFeatureData::UseReverse

#### IFace2 Interface

- IFace2::HasMaterialPropertyValues

#### IFeature Interface

- IFeature::GetDisplayDimension
- IFeature::HasMaterialPropertyValues
- IFeature::MoveFreezeBarTo2 (obsoletes IFeature::MoveFreezeBarTo)

#### IFeatureManager Interface

- IFeatureManager::EditFreeze2 (obsoletes IFeatureManager::EditFreeze)
- IFeatureManager::FeatureAdvancedTableDrivenPattern
- IFeatureManager::FeatureFillet3 (obsoletes IFeatureManager::FeatureFillet2)
- IFeatureManager::FeatureFolderLocation
- IFeatureManager::FeatureLinearPattern4 (obsoletes IFeatureManager::FeatureLinearPattern3)
- IFeatureManager::FeatureLocalCurveDrivenPattern
- IFeatureManager::FeatureLocalSketchDrivenPattern
- IFeatureManager::InsertCosmeticThread3 (obsoletes IFeatureManager::InsertCosmeticThread2)
- IFeatureManager::InsertCosmeticWeldBead2 (obsoletes IFeatureManager::InsertCosmeticWeldBead)
- IFeatureManager::InsertDeleteBody2 (obsoletes IFeatureManager::InsertDeleteBody)
- IFeatureManager::InsertEndCapFeature3 (obsoletes IFeatureManager::InsertEndCapFeature)
- IFeatureManager::InsertFlattenSurface
- IFeatureManager::InsertGussetFeature3 (obsoletes IFeatureManager::InsertGussetFeature)
- IFeatureManager::InsertMoveFace3 (obsoletes IFeatureManager::InsertMoveFace2 and IFeatureManager::IInsertMoveFace2)
- IFeatureManager::InsertSheetMetalGussetFeature3 (obsoletes IFeatureManager::InsertSheetMetalGussetFeature1 and IFeatureManager::InsertSheetMetalGussetFeature2)
- IFeatureManager::PostIntersect
- IFeatureManager::PreIntersect
- IFeatureManager::PreSplitBody2 (obsoletes IFeatureManager::PreSplitbody)

#### IFillPatternFeatureData Interface

- IFillPatternFeatureData::PatternElement

#### IHelixFeatureData Interface

- IHelixFeatureData::AddLastRecord
- IHelixFeatureData::DeleteRecord
- IHelixFeatureData::GetRegionParameterAtIndex
- IHelixFeatureData::InsertRecord
- IHelixFeatureData::PitchCount
- IHelixFeatureData::SetRegionParameterAtIndex
- IHelixFeatureData::VariablePitch

#### IInterferenceDetectionMgr Interface

- IInterferenceDetectionMgr::GetComponentsAndTransforms
- IInterferenceDetectionMgr::SetComponentsAndTransforms
- IInterferenceDetectionMgr::UseTransform

#### ILayer Interface

- ILayer::Printable

#### ILinearPatternFeatureData Interface

- ILinearPatternFeatureData::PatternElement

#### IMirrorPartFeatureData Interface

- IMirrorPartFeatureData::SheetMetalInformation
- IMirrorPartFeatureData::UnlockedProperties

#### IModelDocExtension Interface

- IModelDocExtension::AddDimension (obsoletes IModelDoc2::AddDimension2 and IModelDoc2::IAddDimension2)
- IModelDocExtension::AddSymmetricDimension
- IModelDocExtension::Capture3DView
- IModelDocExtension::Get3DView
- IModelDocExtension::Get3DViewCount
- IModelDocExtension::Get3DViewNames
- IModelDocExtension::Get3DViews
- IModelDocExtension::GetModelBreakViewNames
- IModelDocExtension::GetPrintSpecification
- IModelDocExtension::GetRenderMaterials2 (obsoletes IModelDocExtension::GetRenderMaterials and IModelDocExtension::IGetRenderMaterials)
- IModelDocExtension::GetRenderMaterialsCount2 (obsoletes IModelDocExtension::GetRenderMaterialsCount)
- IModelDocExtension::GetScanto3D
- IModelDocExtension::GetSunLightAdvancedPropertyValues
- IModelDocExtension::HasMaterialPropertyValues
- IModelDocExtension::PrintOut4 (obsoletes IModelDocExtension::PrintOut3 and IModelDocExtension::IPrintOut3)
- IModelDocExtension::Refresh3DViews
- IModelDocExtension::ReorderFeature
- IModelDocExtension::SetSunLightAdvancedPropertyValues
- IModelDocExtension::ShowModelBreakView
- IModelDocExtension::ShowPartRebuildIndicators
- IModelDocExtension::SunLightInformation
- IModelDocExtension::UpdateSunLight

#### IMoveFaceFeatureData Interface

- IMoveFaceFeatureData::EndCondition
- IMoveFaceFeatureData::GetEndConditionEntity
- IMoveFaceFeatureData::GetFromEntity
- IMoveFaceFeatureData::OffsetDistance
- IMoveFaceFeatureData::SetEndConditionEntity
- IMoveFaceFeatureData::SetFromEntity

#### INote Interface

- INote::GetLeaderNumPointsAt

#### IPackAndGo Interface

- IPackAndGo::FlattenToSingleFolder
- IPackAndGo::IncludeToolboxComponents

#### IPageSetup Interface

- IPageSetup::ScaleDraftEdges

#### IRayTraceRendererOptions Interface

- IRayTraceRendererOptions::UseSolidWorksViewAspectRatio

#### IRenderMaterial Interface

- IRenderMaterial::GetLinkedDisplayStates
- IRenderMaterial::SetLinkedDisplayStates

#### ISelectionMgr Interface

- ISelectionMgr::GetSelectByIdSpecification
- ISelectionMgr::GetSelectionSpecification

#### ISheet Interface

- ISheet::InsertRevisionTable2 (obsoletes ISheet::InsertRevisionTable)

#### ISimpleFilletFeatureData2 Interface

- ISimpleFilletFeatureData2::AsymmetricFillet
- ISimpleFilletFeatureData2::DefaultDistance
- ISimpleFilletFeatureData2::GetDistance
- ISimpleFilletFeatureData2::SetDistance

#### ISketchPatternFeatureData Interface

- ISketchPatternFeatureData::PatternElement

#### ISketchRelation Interface

- ISketchRelation::GetDisplayDimension

#### ISketchSegment Interface

- ISketchSegment::EqualSegment

#### ISldWorks Interface

- ISldWorks::GetSafeArrayUtility
- ISldWorks::SetAddinCallbackInfo2 (obsoletes ISldWorks::SetAddinCallbackInfo)
- ISldWorks::StartupProcessCompleted

#### ISMGussetFeatureData Interface

- ISMGussetFeatureData::OverrideDocSettings
- ISMGussetFeatureData::ShowCenter
- ISMGussetFeatureData::ShowProfile

#### ISplitBodyFeatureData Interface

- ISpitBodyFeatureData::SetSplitBodies2 (obsoletes ISplitBodyFeatureData::ISetSpitBodies and ISplitBodyFeatureData::SetSplitBodies)

#### IStructuralMemberFeatureData Interface

- IStructuralMemberFeatureData::GetSketchSegments

#### ISurface Interface

- ISurface::ConeParams2 (obsoletes ISurface::ConeParams)

#### IView Interface

- IView::IsModelBreakState
- IView::ShowModelBreakState

#### IVariableFilletFeatureData2 Interface

- IVariableFilletFeatureData2::AsymmetricFillet
- IVariableFilletFeatureData2::DefaultDistance
- IVariableFilletFeatureData2::GetControlPointDistanceAtIndex
- IVariableFilletFeatureData2::GetDistance
- IVariableFilletFeatureData2::SetControlPointDistanceAtIndex
- IVariableFilletFeatureData2::SetDistance

### Obsoleted interfaces, methods, properties, and delegates

#### IAssemblyDoc Interface

- IAssemblyDoc::AddMate4 (superseded by IAssemblyDoc::AddMate5)
- IAssemblyDoc::EditMate2 (superseded by IAssemblyDoc::EditMate3)
- IAssemblyDoc::MirrorComponents (superseded by IAssemblyDoc::MirrorComponents2)

#### IComponent2 Interface

- IComponent2::GetRenderMaterials (superseded by IComponent2::GetRenderMaterials2)
- IComponent2::GetRenderMaterialsCount (superseded by IComponent2::GetRenderMaterialsCount2)
- IComponent2::IGetRenderMaterials (superseded by IComponent2::GetRenderMaterials2)

#### ICosmeticWeldBeadFeatureData Interface

- ICosmeticWeldBeadFeatureData::GetEntities (superseded by ICosmeticWeldBeadFeatureData::GetEntitiesWeldFrom and ICosmeticWeldBeadFeatureData::GetEntitiesWeldTo)
- ICosmeticWeldBeadFeatureData::SetEntities (superseded by ICosmeticWeldBeadFeatureData::SetEntitiesWeldFrom and ICosmeticWeldBeadFeatureData::SetEntitiesWeldTo)

#### IDisplayData Interface

- IDisplayData::GetArrowHeadAtIndex (superseded by IDisplayData::GetArrowHeadAtIndex2)

#### IDisplayDimension Interface

- IDisplayDimension::SetDual (superseded by IDisplayDimension::SetDual2)
- IDisplayDimension::SetUnits (superseded by IDisplayDimension::SetUnits2)

#### IDrawingDoc Interface

- IDrawingDoc::CreateLayer (superseded by IDrawingDoc::CreateLayer2)
- IDrawingDoc::NewSheet3 (superseded by IDrawingDoc::NewSheet4)
- IDrawingDoc::SetupSheet5 (superseded by IDrawingDoc::SetupSheet6)

#### IFeature Interface

- IFeature::MoveFreezeBarTo (superseded by IFeature::MoveFreezeBarTo2)

#### IFeatureManager Interface

- IFeatureManager::EditFreeze (superseded by IFeatureManager::EditFreeze2)
- IFeatureManager::FeatureFillet2 (superseded by IFeatureManager::FeatureFillet3)
- IFeatureManager::FeatureLinearPattern3 (superseded by IFeatureManager::FeatureLinearPattern4)
- IFeatureManager::IInsertMoveFace2 (superseded by IFeatureManager::InsertMoveFace3)
- IFeatureManager::InsertCosmeticThread2 (superseded by IFeatureManager::InsertCosmeticThread3)
- IFeatureManager::InsertCosmeticWeldBead (superseded by IFeatureManager::InsertCosmeticWeldBead2)
- IFeatureManager::InsertDeleteBody (superseded by IFeatureManager::InsertDeleteBody2)
- IFeatureManager::InsertEndCapFeature (superseded by IFeatureManager::InsertEndCapFeature3)
- IFeatureManager::InsertGussetFeature (superseded by IFeatureManager::InsertGussetFeature3)
- IFeatureManager::InsertMoveFace2 (superseded by IFeatureManager::InsertMoveFace3)
- IFeatureManager::InsertSheetMetalGussetFeature1 (superseded by IFeatureManager::InsertSheetMetalGussetFeature3)
- IFeatureManager::InsertSheetMetalGussetFeature2 (superseded by IFeatureManager::InsertSheetMetalGussetFeature3)
- IFeatureManager::PreSplitbody (superseded by IFeatureManager::PreSplitBody2)

#### IModelDoc2 Interface

- IModelDoc2::AddDimension2 (superseded by IModelDocExtension::AddDimension)
- IModelDoc2::IAddDimension2 (superseded by IModelDocExtension::AddDimension)

#### IModelDocExtension Interface

- IModelDocExtension::GetRenderMaterials (superseded by IModelDocExtension::GetRenderMaterials2)
- IModelDocExtension::GetRenderMaterialsCount (superseded by IModelDocExtension::GetRenderMaterialsCount2)
- IModelDocExtension::IGetRenderMaterials (superseded by IModelDocExtension::GetRenderMaterials2)
- IModelDocExtension::IPrintOut3 (superseded by IModelDocExtension::PrintOut4)
- IModelDocExtension::PrintOut3 (superseded by IModelDocExtension::PrintOut4)

#### ISheet Interface

- ISheet::InsertRevisionTable (superseded by ISheet::InsertRevisionTable2)

#### ISldWorks Interface

- ISldWorks::SetAddinCallbackInfo (superseded by ISldWorks::SetAddinCallbackInfo2)

#### ISplitBodyFeatureData Interface

- ISplitBodyFeatureData::ISetSplitBodies (superseded by ISplitBodyFeatureData::SetSplitBodies2)
- ISplitBodyFeatureData::SetSplitBodies (superseded by ISplitBodyFeatureData::SetSplitBodies2)

#### ISurface Interface

- ISurface::ConeParams (superseded by ISurface::ConeParams2)

## See Also

- Third-party Data in SOLIDWORKS Files
