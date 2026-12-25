---
type: pattern
title: Release Notes 2014
categories: [documents]
---

# Release Notes 2014

This topic provides you with quick access to the enhancements in SolidWorks API 2014.

- Service Pack 5
- Service Pack 3
- Service Pack 1
- Service Pack 0

## Service Pack 5

#### IModelDocExtension APIs

- IModelDocExtension::GetObjectId

## Service Pack 3

### New methods

#### IAnnotation APIs

- IAnnotation::SetPosition2 (obsoletes IAnnotation::SetPosition)

#### IConfiguration APIs

- IConfiguration::ChildComponentDisplayInBOM (obsoletes IConfiguration::ShowChildComponentsInBOM)

#### IDetailCircle APIs

- IDetailCircle::GetLabelPosition
- IDetailCircle::SetLabelPosition

### Obsoleted methods

#### IAnnotation APIs

- IAnnotation::SetPosition (superseded by IAnnotation::SetPosition2)

#### IConfiguration APIs

- IConfiguration::ShowChildComponentsInBOM (superseded by IConfiguration::ChildComponentDisplayInBOM)

## Service Pack 1

### New methods

#### IEquationMgr APIs

- IEquationMgr::UpdateValuesFromExternalEquationFile

#### IPropertyManagerPage2 APIs

- IPropertyManagerPage2::AddControl2 (obsoletes IPropertyManagerPage2::AddControl and IPropertyManagerPage2::IAddControl)

#### IPropertyManagerPageGroup APIs

- IPropertyManagerPageGroup::AddControl2 (obsoletes IPropertyManagerPageGroup::AddControl and IPropertyManagerPageGroup::IAddControl)

#### IPropertyManagerPageTab APIs

- IPropertyManagerPageTab::AddControl2 (obsoletes IPropertyManagePageTab::AddControl and IPropertyManagerPageTab::IAddControl)

### Obsoleted methods

#### IPropertyManagerPage2 APIs

- IPropertyManagerPage2::AddControl (superseded by IPropertyManagerPage2::AddControl2)
- IPropertyManagerPage2::IAddControl (superseded by IPropertyManagerPage2::AddControl2)

#### IPropertyManagerPageGroup APIs

- IPropertyManagerPageGroup::AddControl (superseded by IPropertyManagerPageGroup::AddControl2)
- IPropertyManagerPageGroup::IAddControl (superseded by IPropertyManagerPageGroup::AddControl2)

#### IPropertyManagerPageTab APIs

- IPropertyManagerPageTab::AddControl (superseded by IPropertyManagerPageTab::AddControl2)
- IPropertyManagerPageTab::IAddControl (superseded by IPropertyManagerPageTab::AddControl2)

## Service Pack 0

- New functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted interfaces, methods, properties, and delegates

### New functionality

Major enhancements are:
- Access mirror part feature data. See IMirrorPartFeatureData.
- Access flat-pattern folders in the FeatureManager design tree. See IFlatPatternFolder and IFeatureManager::GetFlatPatternFolder.
- Access sheet metal gusset feature data. See IFeatureManager::InsertSheetMetalGussetFeature, IFeatureManager::InsertSheetMetalGussetFeature2, and ISMGussetFeatureData.
- Access sheet metal folders in the FeatureManager design tree. See ISheetMetalFolder and IFeatureManager::GetSheetMetalFolder.
- Access Fill Pattern feature data. See IFillPatternFeatureData and IFeatureManager::FeatureFillPattern.
- Assign line styles to dimension leaders, lines, and extension lines:
  - Set the style and thickness of dimension leaders and lines. See IDisplayDimension::SetLineFontExtensionStyle, IDisplayDimension::SetLineFontExtensionThickness, IDisplayDimension::SetLineFontDimensionStyle, and IDisplayDimension::SetLineFontDimensionThickness.
  - Get and set dimension extension line properties. See IDisplayDimension::ExtensionLineSameAsLeaderStyle, IDisplayDimension::GetExtensionLineAsCenterline, IDisplayDimension::SetExtensionLineAsCenterline, IDisplayDimension::ExtensionLineUseDocumentDisplay, and IDisplayDimension::ResetExtensionLineStyle.
- Support for angular running dimensions:
  - Insert angular running dimensions into drawings. See IDrawingDoc::InsertAngularRunningDim.
  - Add, align, and rejog angular running dimensions. See IModelDocExtension::AddAngularRunningDim, IModelDocExtension::AlignRunningDimension, and IModelDocExtension::ReJogRunningDimension.
  - Get and set whether all angular running dimensions run in the closest direction from the baseline. See IDisplayDimension::RunBidirectionally.
  - Extend the angular running dimension extension line to the center of the dimension set. See IDisplayDimension::ExtensionLineExtendsFromCenterOfSet.
- Create a new part document that mirrors another part document about a selected reference plane or planar face. See IPartDoc::MirrorPart2.
- Select assembly components by percent of assembly size. See IAssemblyDoc::SelectComponentsBySize.
- Get better error reporting when getting, setting, adding, or deleting custom properties. See ICustomPropertyManager::Add3, ICustomPropertyManager::Delete2, ICustomPropertyManager::Get5, ICustomPropertyManager::GetAll2, and ICustomPropertyManager::Set2.
- Attach an existing annotation to a drawing sheet or view. See IDrawingDoc::AttachAnnotation.
- Replace the specified instance of a model in specified drawing views. See IDrawingDoc::ReplaceViewModel.
- Get library feature reference names. See ILibraryFeatureData::GetReferences3 and ILibraryFeatureData::IGetReferences3.
- Get and set whether a part is a SolidWorks Toolbox part. See IModelDocExtension::ToolboxPartType.
- Get a return code after rebuilding an assembly or drawing. See IModelDocExtension::Rebuild.
- Get and set the property values for a sunlight source. See IModelDocExtension::GetSunLightSourcePropertyValues and IModelDocExtension::SetSunLightSourcePropertyValues.
- Access SolidWorks CommandManager tabs:
  - Get all of the tab names. See IModelDocExtension::GetCommandTabs.
  - Get and set the visibility of a tab. See IModelDocExtension::CommandTabVisible.
  - Get and set the active tab. See IModelDocExtension::ActiveCommandTab.
  - Get and set the index of the tab. See IModelDocExtension::ActiveCommandTabIndex.
  - Send notification when a tab is about to be activated for:
    - Assembly document. See DAssemblyDocEvents_CommandManagerTabActivatedPreNotifyEventHandler.
    - Drawing document. See DDrawingDocEvents_CommandManagerTabActivatedPreNotifyEventHandler.
    - Part document. See DPartDocEvents_CommandManagerTabActivatedPreNotifyEventHandler.
- Get and set whether to generate a graphics-only section view. See ISectionViewData::GraphicsOnlySection.
- Get and set whether to override default sheet metal feature parameters. See ISheetMetalFeatureData::GetOverrideDefaultParameter and ISheetMetalFeatureData::SetOverrideDefaultParameter.
- Get and set whether to use a sheet metal feature gauge table. See ISheetMetalFeatureData::GetUseGaugeTable and ISheetMetalFeatureData::SetUseGaugeTable.
- Get the actual entities associated with a sketch relation. See ISketchRelation::GetDefinitionEntities2 and ISketchRelation::IGetDefinitionEntities2.
- Save various aspects of a part (sheet metal, faces, loops, and annotation views) to one or more DXF/DWG files, preserving the specified filename. See IPartDoc::ExportToDWG2 and IPartDoc::IExportToDWG2.
- Get and set the text format and font size of a callout. See ICallout::TextFormat and ICallout::FontSize.
- Change standard model views and reset them to their default settings. See IModelDocExtension::UpdateStandardViews and IModelDocExtension::ResetStandardViews.
- Get all visible entities, including silhouette edges, in a drawing view. See IView::GetVisibleEntityCount2, IView::GetVisibleEntities2, and IView::IGetVisibleEntities2.
- Specify the alignment of an auxiliary drawing view. See IView::AlignDrawingView.
- Send notification when a document is printed. See DModelViewEvents_PrintNotify2EventHandler.
- Get the persistent ID of:
  - Component. See IComponent2::GetID.
  - Feature. See IFeature::GetID.
- Derive the hole series feature data interface from IDispatch instead of IUnknown. See IHoleSeriesFeatureData2.
- Insert general table annotations in part and assembly documents. See IModelDocExtension::InsertGeneralTableAnnotation.
- Add equations to models in various configurations. See IEquationMgr::Add3, IEquationMgr::IAdd3, IEquationMgr::SetEquationAndConfigurationOption, IEquationMgr::ISetEquationAndConfigurationOption, and IEquationMgr::GetConfigurationOption.
- Get the fixed face of a Flat-Pattern feature in a sheet metal part created in any version of SolidWorks. See IFlatPatternFeatureData::FixedFace2.
- Get and set whether the text of a note is all uppercase. See INote::AllUpperCase.
- Get and set whether to select the To bounding box option for leaders in the PropertyManager page for notes. See INote::ToBoundingBox.
- Insert formed lofted bend features in sheet metal parts. See IFeatureManager::InsertSheetMetalLoftedBend2, ILoftedBendsFeatureData::FacetingOption, ILoftedBendsFeatureData::FacetValue, ILoftedBendsFeatureData::FormedMethod, and ILoftedBendsFeatureData::ReferToEndPoint.
- Get, set, and modify lower display dimension text. See IDisplayDimension::LowerInspection, IDisplayDimension::ShowLowerParenthesis, IDisplayDimension::Split, IDisplayDimension::GetLowerText, IDisplayDimension::SetLowerText, IModelDocExtension::EditDimensionProperties, and IModelDocExtension::IEditDimensionProperties.
- Extrude features using reference planes. See IFeatureManager::FeatureExtrusion3.
- Replace a sketch entity in a model with another sketch entity, preserving all references. See ISketchManager::SketchReplace.
- Get and set whether a GTol frame is part of a composite frame. See IGtol::GetCompositeFrame2 and IGtol::SetCompositeFrame2.
- Save a selected weldment member, surface body, or solid body to another part document. See IPartDoc::SaveToFile3.
- Add a mate to an assembly with the option to lock mate component rotation. See IAssemblyDoc::AddMate4.
- Create slots using the Hole Wizard. See IFeatureManager::HoleWizard5 and IWizardHoleFeatureData2::Length.
- Create symmetric conic fillet features. See IFeatureManager::FeatureFillet2 and IFeatureManager::IFeatureFillet2.
- Access simple symmetric conic fillet feature data. See ISimpleFilletFeatureData2::GetConicRhoOrRadius, ISimpleFilletFeatureData2::IGetConicRhoOrRadius, ISimpleFilletFeatureData2::ISetConicRhoOrRadius, ISimpleFilletFeatureData2::SetConicRhoOrRadius, ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile, and ISimpleFilletFeatureData2::DefaultConicRhoOrRadius.
- Access variable radius symmetric conic fillet feature data. See IVariableFilletFeatureData2::GetConicRhoOrRadius, IVariableFilletFeatureData2::GetConicRhoOrRadius2, IVariableFilletFeatureData2::GetControlPointConicRhoOrRadiusAtIndex, IVariableFilletFeatureData2::IGetConicRhoOrRadius, IVariableFilletFeatureData2::ISetConicRhoOrRadius, IVariableFilletFeatureData2::SetConicRhoOrRadius, IVariableFilletFeatureData2::SetControlPointConicRhoOrRadiusAtIndex, IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile, and IVariableFilletFeatureData2::DefaultConicRhoOrRadius.
- Get and set whether to hide cut surface bodies in section views. See IDrSection::CutSurfaceBodies.
- Start and stop automatic horizontal splitting of tables. See ITableAnnotation::HorizontalAutoSplit and ITableAnnotation::StopAutoSplitting.
- Add a path length dimension to a document. See IModelDocExtension::AddPathLengthDim.
- Add a corner relief feature to a sheet metal body. See IFeatureManager::AddCornerReliefCorner, IFeatureManager::AddCornerReliefType, and IFeatureManager::FinishCornerRelief.
- Save table sort settings to a BOM table in a drawing and apply the saved settings to re-sort the table. See IBomTableSortData::SaveCurrentSortParameters and IBomTableAnnotation::ApplySavedSortScheme.
- Set the distance between the quantity and the balloon in a balloon annotation. See IModelDocExtension::EditBalloonProperties2.

### New interfaces

#### IFillPatternFeatureData APIs

- IFillPatternFeatureData::AccessSelections
- IFillPatternFeatureData::AutoSelect
- IFillPatternFeatureData::CreateSeedCutPolygonSides
- IFillPatternFeatureData::CreateSeedCutType
- IFillPatternFeatureData::Diagonal
- IFillPatternFeatureData::Diameter
- IFillPatternFeatureData::Dimension
- IFillPatternFeatureData::FeatureScope
- IFillPatternFeatureData::FeatureScopeBodies
- IFillPatternFeatureData::FeaturesToPatternType
- IFillPatternFeatureData::GeometryPattern
- IFillPatternFeatureData::InnerRadius
- IFillPatternFeatureData::InstanceSpacing
- IFillPatternFeatureData::LayoutSpacingType
- IFillPatternFeatureData::LoopSpacing
- IFillPatternFeatureData::Margins
- IFillPatternFeatureData::NoOfInstances
- IFillPatternFeatureData::OuterRadius
- IFillPatternFeatureData::PatternBodyArray
- IFillPatternFeatureData::PatternDirection
- IFillPatternFeatureData::PatternDirectionType
- IFillPatternFeatureData::PatternFaceArray
- IFillPatternFeatureData::PatternFeatureArray
- IFillPatternFeatureData::PatternFillBoundaryArray
- IFillPatternFeatureData::PatternLayoutPolygonSides
- IFillPatternFeatureData::PatternLayoutType
- IFillPatternFeatureData::PropagateVisualProperty
- IFillPatternFeatureData::ReleaseSelectionAccess
- IFillPatternFeatureData::Rotation
- IFillPatternFeatureData::SeedCutFlipShapeDirection
- IFillPatternFeatureData::SeedFeatureCenter
- IFillPatternFeatureData::SeedFeatureCenterType
- IFillPatternFeatureData::SkippedItemArray
- IFillPatternFeatureData::StaggerAngle

#### IFlatPatternFolder APIs

- IFlatPatternFolder::GetFeature
- IFlatPatternFolder::GetFlatPatternCount
- IFlatPatternFolder::GetFlatPatterns

#### IHoleSeriesFeatureData2 APIs (obsoletes IHoleSeriesFeatureData APIs)

- IHoleSeriesFeatureData2::AccessSelections (obsoletes IHoleSeriesFeatureData::AccessSelections)
- IHoleSeriesFeatureData2::BoltDiameter (obsoletes IHoleSeriesFeatureData::BoltDiameter)
- IHoleSeriesFeatureData2::BoltHeadDiameter (obsoletes IHoleSeriesFeatureData::BoltHeadDiameter)
- IHoleSeriesFeatureData2::EndFace (obsoletes IHoleSeriesFeatureData::EndFace)
- IHoleSeriesFeatureData2::FastenerBottomHoleType (obsoletes IHoleSeriesFeatureData::FastenerBottomHoleType)
- IHoleSeriesFeatureData2::FastenerDefaultUnits (obsoletes IHoleSeriesFeatureData::FastenerDefaultUnits)
- IHoleSeriesFeatureData2::FastenerHoleCount (obsoletes IHoleSeriesFeatureData::FastenerHoleCount)
- IHoleSeriesFeatureData2::FastenerTopHoleType (obsoletes IHoleSeriesFeatureData::FastenerTopHoleType)
- IHoleSeriesFeatureData2::GetComponents (obsoletes IHoleSeriesFeatureData::GetComponents)
- IHoleSeriesFeatureData2::GetComponentsCount (obsoletes IHoleSeriesFeatureData::GetComponentsCount)
- IHoleSeriesFeatureData2::GetHoleBottomMateEntity (obsoletes IHoleSeriesFeatureData::GetHoleBottomMateEntity)
- IHoleSeriesFeatureData2::GetHoleTopMateEntity (obsoletes IHoleSeriesFeatureData::GetHoleTopMateEntity)
- IHoleSeriesFeatureData2::GetSketchPoints (obsoletes IHoleSeriesFeatureData::GetSketchPoints)
- IHoleSeriesFeatureData2::GetSketchPointsCount (obsoletes IHoleSeriesFeatureData::GetSketchPointsCount)
- IHoleSeriesFeatureData2::IAccessSelections (obsoletes IHoleSeriesFeatureData::IAccessSelections)
- IHoleSeriesFeatureData2::IGetComponents (obsoletes IHoleSeriesFeatureData::IGetComponents)
- IHoleSeriesFeatureData2::IGetHoleBottomMateEntity (obsoletes IHoleSeriesFeatureData::IGetHoleBottomMateEntity)
- IHoleSeriesFeatureData2::IGetHoleTopMateEntity (obsoletes IHoleSeriesFeatureData::IGetHoleTopMateEntity)
- IHoleSeriesFeatureData2::IGetSketchPoints (obsoletes IHoleSeriesFeatureData::IGetSketchPoints)
- IHoleSeriesFeatureData2::Material (obsoletes IHoleSeriesFeatureData::Material)
- IHoleSeriesFeatureData2::NutDiameter (obsoletes IHoleSeriesFeatureData::NutDiameter)
- IHoleSeriesFeatureData2::Preload (obsoletes IHoleSeriesFeatureData::Preload)
- IHoleSeriesFeatureData2::ReleaseSelectionAccess (obsoletes IHoleSeriesFeatureData::ReleaseSelectionAccess)
- IHoleSeriesFeatureData2::Size (obsoletes IHoleSeriesFeatureData::Size)
- IHoleSeriesFeatureData2::Standard (obsoletes IHoleSeriesFeatureData::Standard)
- IHoleSeriesFeatureData2::StartFace (obsoletes IHoleSeriesFeatureData::StartFace)
- IHoleSeriesFeatureData2::Type (obsoletes IHoleSeriesFeatureData::Type)

#### IMirrorPartFeatureData APIs

- IMirrorPartFeatureData::AbsorbedSketches
- IMirrorPartFeatureData::AccessSelections
- IMirrorPartFeatureData::Axes
- IMirrorPartFeatureData::CoordinateSystems
- IMirrorPartFeatureData::CosmeticThreads
- IMirrorPartFeatureData::CustomProperties
- IMirrorPartFeatureData::CutListProperties
- IMirrorPartFeatureData::GetMirrorPlane
- IMirrorPartFeatureData::GetMirrorPlaneType
- IMirrorPartFeatureData::GetModelDoc
- IMirrorPartFeatureData::GetTransform
- IMirrorPartFeatureData::HoleWizardData
- IMirrorPartFeatureData::ModelDimensions
- IMirrorPartFeatureData::PathName
- IMirrorPartFeatureData::Planes
- IMirrorPartFeatureData::ReleaseSelectionAccess
- IMirrorPartFeatureData::SolidBodies
- IMirrorPartFeatureData::SurfaceBodies
- IMirrorPartFeatureData::UnabsorbedSketches

#### ISheetMetalFolder APIs

- ISheetMetalFolder::GetFeature
- ISheetMetalFolder::GetSheetMetalCount
- ISheetMetalFolder::GetSheetMetals

#### ISMGussetFeatureData APIs

- ISMGussetFeatureData::AccessSelections
- ISMGussetFeatureData::DraftAngle
- ISMGussetFeatureData::DraftSideFaces
- ISMGussetFeatureData::EdgeFilletRadius
- ISMGussetFeatureData::FilletGussetEdges
- ISMGussetFeatureData::FilletInnerCorners
- ISMGussetFeatureData::FilletOuterCorners
- ISMGussetFeatureData::FlipDimSides
- ISMGussetFeatureData::FlipOffset
- ISMGussetFeatureData::GussetThickness
- ISMGussetFeatureData::GussetType
- ISMGussetFeatureData::IndentDepth
- ISMGussetFeatureData::IndentWidth
- ISMGussetFeatureData::InnerCornerFilletRadius
- ISMGussetFeatureData::OffsetDistance
- ISMGussetFeatureData::OuterCornerFilletRadius
- ISMGussetFeatureData::ProfileAngleDim
- ISMGussetFeatureData::ProfileDimensionScheme
- ISMGussetFeatureData::ProfileHeightDim
- ISMGussetFeatureData::ProfileLengthDim
- ISMGussetFeatureData::ProfileType
- ISMGussetFeatureData::ReferenceLine
- ISMGussetFeatureData::ReferencePoint
- ISMGussetFeatureData::ReleaseSelectionAccess
- ISMGussetFeatureData::SupportingFaces
- ISMGussetFeatureData::UseAngleDimForProfile
- ISMGussetFeatureData::UseOffset

### New methods, properties, and delegates

#### IAssemblyDoc APIs

- DAssemblyDocEvents_CommandManagerTabActivatedPreNotifyEventHandler
- IAssemblyDoc::AddMate4 (obsoletes IAssemblyDoc::AddMate3)
- IAssemblyDoc::SelectComponentsBySize

#### IBomTableAnnotation APIs

- IBomTableAnnotation::ApplySavedSortScheme

#### IBomTableSortData APIs

- IBomTableSortData::SaveCurrentSortParameters

#### ICallout APIs

- ICallout::FontSize
- ICallout::TextFormat

#### IComponent APIs

- IComponent2::GetID

#### ICustomPropertyManager APIs

- ICustomPropertyManager::Add3 (obsoletes ICustomPropertyManager::Add2)
- ICustomPropertyManager::Delete2 (obsoletes ICustomPropertyManager::Delete)
- ICustomPropertyManager::Get5 (obsoletes ICustomPropertyManager::Get4)
- ICustomPropertyManager::GetAll2 (obsoletes ICustomPropertyManager::GetAll)
- ICustomPropertyManager::Set2 (obsoletes ICustomPropertyManager::Set)

#### IDisplayDimension APIs

- IDisplayDimension::ExtensionLineExtendsFromCenterOfSet
- IDisplayDimension::ExtensionLineSameAsLeaderStyle
- IDisplayDimension::ExtensionLineUseDocumentDisplay
- IDisplayDimension::GetExtensionLineAsCenterline
- IDisplayDimension::GetLowerText
- IDisplayDimension::LowerInspection
- IDisplayDimension::ResetExtensionLineStyle
- IDisplayDimension::RunBidirectionally
- IDisplayDimension::SetExtensionLineAsCenterline
- IDisplayDimension::SetLineFontDimensionStyle
- IDisplayDimension::SetLineFontDimensionThickness
- IDisplayDimension::SetLineFontExtensionStyle
- IDisplayDimension::SetLineFontExtensionThickness,
- IDisplayDimenson::SetLowerText
- IDisplayDimension::ShowLowerParenthesis
- IDisplayDimension::Split

#### IDrawingDoc APIs

- DDrawingDocEvents_CommandManagerTabActivatedPreNotifyEventHandler
- IDrawingDoc::AttachAnnotation
- IDrawingDoc::InsertAngularRunningDim
- IDrawingDoc::ReplaceViewModel

#### IDrSection APIs

- IDrSection::CutSurfaceBodies

#### IEquationMgr APIs

- IEquationMgr::Add3
- IEquationMgr::GetConfigurationOption
- IEquationMgr::IAdd3
- IEquationMgr::ISetEquationAndConfigurationOption
- IEquationMgr::SetEquationAndConfigurationOption

#### IFeature APIs

- IFeature::GetID

#### IFeatureManager APIs

- IFeatureManager::AddCornerReliefCorner
- IFeatureManager::AddCornerReliefType
- IFeatureManager::FeatureExtrusion3 (obsoletes IFeatureManager::FeatureExtrusion2)
- IFeatureManager::FeatureFillet2 (obsoletes IFeatureManager::FeatureFillet)
- IFeatureManager::FeatureFillPattern
- IFeatureManager::FinishCornerRelief
- IFeatureManager::GetFlatPatternFolder
- IFeatureManager::GetSheetMetalFolder
- IFeatureManager::HoleWizard5 (obsoletes IFeatureManager::HoleWizard4)
- IFeatureManager::IFeatureFillet2 (obsoletes IFeatureManager::IFeatureFillet)
- IFeatureManager::InsertSheetMetalGussetFeature
- IFeatureManager::InsertSheetMetalGussetFeature2
- IFeatureManager::InsertSheetMetalLoftedBend2 (obsoletes IFeatureManager::InsertSheetMetalLoftedBend)

#### IFlatPatternFeatureData APIs

- IFlatPatternFeatureData::FixedFace2 (obsoletes IFlatPatternFeatureData::FixedFace)

#### IGtol APIs

- IGtol::GetCompositeFrame2 (obsoletes IGtol::GetCompositeFrame)
- IGtol::SetCompositeFrame2 (obsoletes IGtol::SetCompositeFrame)

#### ILibraryFeatureData APIs

- ILibraryFeatureData::GetReferences3 (obsoletes ILibraryFeatureData::GetReferences2)
- ILibraryFeatureData::IGetReferences3 (obsoletes ILibraryFeatureData::IGetReferences2)

#### ILoftedBendsFeatureData APIs

- ILoftedBendsFeatureData::FacetingOption
- ILoftedBendsFeatureData::FacetValue
- ILoftedBendsFeatureData::FormedMethod
- ILoftedBendsFeatureData::ReferToEndPoint

#### IModelDocExtension APIs

- IModelDocExtension::ActiveCommandTab
- IModelDocExtension::ActiveCommandTabIndex
- IModelDocExtension::AddAngularRunningDim
- IModelDocExtension::AddPathLengthDim
- IModelDocExtension::AlignRunningDimension.
- IModelDocExtension::CommandTabVisible
- IModelDocExtension::EditBalloonProperties2 (obsoletes IModelDocExtension::EditBalloonProperties)
- IModelDocExtension::EditDimensionProperties (obsoletes IModelDoc2::EditDimensionProperties3)
- IModelDocExtension::GetCommandTabs
- IModelDocExtension::GetSunLightSourcePropertyValues
- IModelDocExtension::IEditDimensionProperties (obsoletes IModelDoc2::EditDimensionProperties3)
- IModelDocExtension::InsertGeneralTableAnnotation
- IModelDocExtension::Rebuild (obsoletes IModelDoc2::Rebuild)
- IModelDocExtension::ReJogRunningDimension
- IModelDocExtension::ResetStandardViews
- IModelDocExtension::SetSunLightSourcePropertyValues
- IModelDocExtension::ToolboxPartType
- IModelDocExtension::UpdateStandardViews

#### IModelView APIs

- DModelViewEvents_PrintNotify2EventHandler (obsoletes DModelViewEvents_PrintNotifyEventHandler)

#### INote APIs

- INote::AllUpperCase
- INote::ToBoundingBox

#### IPartDoc APIs

- DPartDocEvents_CommandManagerTabActivatedPreNotifyEventHandler
- IPartDoc::ExportToDWG2 (obsoletes IPartDoc::ExportToDWG)
- IPartDoc::IExportToDWG2 (obsoletes IPartDoc::IExportToDWG)
- IPartDoc::MirrorPart2 (obsoletes IPartDoc::MirrorPart)
- IPartDoc::SaveToFile3 (obsoletes IPartDoc::SaveToFile2)

#### ISectionViewData APIs

- ISectionViewData::GraphicsOnlySection

#### ISheetMetalFeatureData APIs

- ISheetMetalFeatureData::GetOverrideDefaultParameter
- ISheetMetalFeatureData::GetUseGaugeTable
- ISheetMetalFeatureData::SetOverrideDefaultParameter
- ISheetMetalFeatureData::SetUseGaugeTable

#### ISilhouetteEdge APIs

- ISilhouetteEdge::Select2 (obsoletes ISilhouetteEdge::Select)

#### ISimpleFilletFeatureData2 APIs

- ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile
- ISimpleFilletFeatureData2::DefaultConicRhoOrRadius
- ISimpleFilletFeatureData2::GetConicRhoOrRadius
- ISimpleFilletFeatureData2::IGetConicRhoOrRadius
- ISimpleFilletFeatureData2::ISetConicRhoOrRadius
- ISimpleFilletFeatureData2::SetConicRhoOrRadius

#### ISketchManager APIs

- ISketchManager::SketchReplace

#### ISketchRelation APIs

- ISketchRelation::GetDefinitionEntities2 (obsoletes ISketchRelation::GetDefinitionEntities)
- ISketchRelation::IGetDefinitionEntities2 (obsoletes ISketchRelation::IGetDefinitionEntities)

#### ITableAnnotation APIs

- ITableAnnotation::HorizontalAutoSplit
- ITableAnnotation::StopAutoSplitting

#### IVariableFilletFeatureData2 APIs

- IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile
- IVariableFilletFeatureData2::DefaultConicRhoOrRadius
- IVariableFilletFeatureData2::GetConicRhoOrRadius
- IVariableFilletFeatureData2::GetConicRhoOrRadius2
- IVariableFilletFeatureData2::GetControlPointConicRhoOrRadiusAtIndex
- IVariableFilletFeatureData2::IGetConicRhoOrRadius
- IVariableFilletFeatureData2::ISetConicRhoOrRadius
- IVariableFilletFeatureData2::SetConicRhoOrRadius
- IVariableFilletFeatureData2::SetControlPointConicRhoOrRadiusAtIndex

#### IView APIs

- IView::AlignDrawingView
- IView::GetVisibleEntities2 (obsoletes IView::GetVisibleEntities)
- IView::GetVisibleEntityCount2 (obsoletes IView::GetVisibleEntityCount)
- IView::IGetVisibleEntities2 (obsoletes IView::IGetVisibleEntities)

#### IWizardHoleFeatureData2

- IWizardHoleFeatureData2::Length

### Obsoleted interfaces, methods, properties, and delegates

#### IAssemblyDoc APIs

- IAssemblyDoc::AddMate3 (superseded by IAssemblyDoc::AddMate4)

#### ICustomPropertyManager APIs

- ICustomPropertyManager::Add2 (superseded by ICustomPropertyManager::Add3)
- ICustomPropertyManager::Delete (superseded by ICustomPropertyManager::Delete2)
- ICustomPropertyManager::Get4 (superseded by ICustomPropertyManager::Get5)
- ICustomPropertyManager::GetAll (superseded by ICustomPropertyManager::GetAll2)
- ICustomPropertyManager::Set (superseded by ICustomPropertyManager::Set2)

#### IFeatureManager APIs

- IFeatureManager::FeatureExtrusion2 (superseded by IFeatureManager::FeatureExtrusion3)
- IFeatureManager::FeatureFillet (superseded by IFeatureManager::FeatureFillet2)
- IFeatureManager::HoleWizard4 (superseded by IFeatureManager::HoleWizard5)
- IFeatureManager::IFeatureFillet (superseded by IFeatureManager::IFeatureFillet2)
- IFeatureManager::InsertSheetMetalLoftedBend (superseded by IFeatureManager::InsertSheetMetalLoftedBend2)

#### IFlatPatternFeatureData APIs

- IFlatPatternFeatureData::FixedFace (superseded by IFlatPatternFeatureData::FixedFace2)

#### IGtol APIs

- IGtol::GetCompositeFrame (superseded by IGtol::GetCompositeFrame2)
- IGtol::SetCompositeFrame (superseded by IGtol::SetCompositeFrame2)

#### IHoleSeriesFeatureData APIs (superseded by IHoleSeriesFeatureData2 APIs)

- IHoleSeriesFeatureData::AccessSelections (superseded by IHoleSeriesFeatureData2::AccessSelections)
- IHoleSeriesFeatureData::BoltDiameter (superseded by IHoleSeriesFeatureData2::BoltDiameter)
- IHoleSeriesFeatureData::BoltHeadDiameter (superseded by IHoleSeriesFeatureData2::BoltHeadDiameter)
- IHoleSeriesFeatureData::EndFace (superseded by IHoleSeriesFeatureData2::EndFace)
- IHoleSeriesFeatureData::FastenerBottomHoleType (superseded by IHoleSeriesFeatureData2::FastenerBottomHoleType)
- IHoleSeriesFeatureData::FastenerDefaultUnits (superseded by IHoleSeriesFeatureData2::FastenerDefaultUnits)
- IHoleSeriesFeatureData::FastenerHoleCount (superseded by IHoleSeriesFeatureData2::FastenerHoleCount)
- IHoleSeriesFeatureData::FastenerTopHoleType (superseded by IHoleSeriesFeatureData2::FastenerTopHoleType)
- IHoleSeriesFeatureData::GetComponents (superseded by IHoleSeriesFeatureData2::GetComponents)
- IHoleSeriesFeatureData::GetComponentsCount (superseded by IHoleSeriesFeatureData2::GetComponentsCount)
- IHoleSeriesFeatureData::GetHoleBottomMateEntity (superseded by IHoleSeriesFeatureData2::GetHoleBottomMateEntity)
- IHoleSeriesFeatureData::GetHoleTopMateEntity (superseded by IHoleSeriesFeatureData2::GetHoleTopMateEntity)
- IHoleSeriesFeatureData::GetSketchPoints (superseded by IHoleSeriesFeatureData2::GetSketchPoints)
- IHoleSeriesFeatureData::GetSketchPointsCount (superseded by IHoleSeriesFeatureData2::GetSketchPointsCount)
- IHoleSeriesFeatureData::IAccessSelections (superseded by IHoleSeriesFeatureData2::IAccessSelections)
- IHoleSeriesFeatureData::IGetComponents (superseded by IHoleSeriesFeatureData2::IGetComponents)
- IHoleSeriesFeatureData::IGetHoleBottomMateEntity (superseded by IHoleSeriesFeatureData2::IGetHoleBottomMateEntity)
- IHoleSeriesFeatureData::IGetHoleTopMateEntity (superseded by IHoleSeriesFeatureData2::IGetHoleTopMateEntity)
- IHoleSeriesFeatureData::IGetSketchPoints (superseded by IHoleSeriesFeatureData2::IGetSketchPoints)
- IHoleSeriesFeatureData::Material (superseded by IHoleSeriesFeatureData2::Material)
- IHoleSeriesFeatureData::NutDiameter (superseded by IHoleSeriesFeatureData2::NutDiameter)
- IHoleSeriesFeatureData::Preload (superseded by IHoleSeriesFeatureData2::Preload)
- IHoleSeriesFeatureData::ReleaseSelectionAccess (superseded by IHoleSeriesFeatureData2::ReleaseSelectionAccess)
- IHoleSeriesFeatureData::Size (superseded by IHoleSeriesFeatureData2::Size)
- IHoleSeriesFeatureData::Standard (superseded by IHoleSeriesFeatureData2::Standard)
- IHoleSeriesFeatureData::StartFace (superseded by IHoleSeriesFeatureData2::StartFace)
- IHoleSeriesFeatureData::Type (superseded by IHoleSeriesFeatureData2::Type)

#### ILibraryFeatureData APIs

- ILibraryFeatureData::GetReferences2 (superseded by ILibraryFeatureData::GetReferences3)
- ILibraryFeatureData::IGetReferences2 (superseded by ILibraryFeatureData::IGetReferences3)

#### IModelDoc2 APIs

- IModelDoc2::EditDimensionProperties3 (superseded by IModelDocExtension::EditDimensionProperties)
- IModelDoc2::IEditDimensionProperties3 (superseded by IModelDocExtension::IEditDimensionProperties)
- IModelDoc2::Rebuild (superseded by IModelDocExtension::Rebuild)

#### IModelDocExtension APIs

- IModelDocExtension::EditBalloonProperties (superseded by IModelDocExtension::EditBalloonProperties2)

#### IModelView APIs

- DModelViewEvents_PrintNotifyEventHandler (superseded by DModelViewEvents_PrintNotify2EventHandler)

#### IPartDoc APIs

- IPartDoc::ExportToDWG (superseded by IPartDoc::ExportToDWG2)
- IPartDoc::IExportToDWG (superseded by IPartDoc::IExportToDWG2)
- IPartDoc::MirrorPart (superseded by IPartDoc::MirrorPart2)
- IPartDoc::SaveToFile2 (superseded by IPartDoc::SaveToFile3)

#### ISilhouetteEdge APIs

- ISilhouetteEdge::Select (superseded by ISilhouetteEdge::Select2)

#### ISketchRelation APIs

- ISketchRelation::GetDefinitionEntities (superseded by ISketchRelation::GetDefinitionEntities2)
- ISketchRelation::IGetDefinitionEntities (superseded by ISketchRelation::IGetDefinitionEntities2)

#### IView APIs

- IView::GetVisibleEntities (superseded by IView::GetVisibleEntities2)
- IView::GetVisibleEntityCount (superseded by IView::GetVisibleEntityCount2)
- IView::IGetVisibleEntities (superseded by IView::IGetVisibleEntities2)

## See Also

- Release Notes 2026
