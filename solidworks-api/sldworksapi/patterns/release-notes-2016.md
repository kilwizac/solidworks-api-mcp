---
type: pattern
title: Release Notes 2016
categories: [documents]
---

# Release Notes 2016

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2016.

- Service Pack 5
- Service Pack 4
- Service Pack 3
- Service Pack 2
- Service Pack 1
- Service Pack 0

## Service Pack 5

### New method

#### IAssemblyDoc Interface

- IAssemblyDoc::MirrorComponents3 (obsoletes IAssemblyDoc::MirrorComponents2)

### Obsolete method

#### IAssemblyDoc Interface

- IAssemblyDoc::MirrorComponents2 (superseded by IAssemblyDoc::MirrorComponents3)

## Service Pack 4

### New method

#### IEquationMgr Interface

- IEquationMgr::GlobalVariable

## Service Pack 3

### New method

#### IDisplayDimension Interface

- IDisplayDimension::SupplementaryAngle

## Service Pack 2

### New methods and property

#### ICosmeticWeldBeadFeatureData Interface

- ICosmeticWeldBeadFeatureData::GetReferenceEdges

#### ISldWorks Interface

- ISldWorks::GetInterfaceBrightnessThemeColors

#### IView Interface

- IView::PositionLocked

## Service Pack 1

### New method and delegate

#### ISldWorks Interface

- DSldWorksDocEvents_InterfaceBrightnessThemeChangeNotifyEventHandler

#### ISwHtmlInterface Interface

- ISwHtmlInterface::GetInterfaceBrightnessTheme

## Service Pack 0

- New functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted methods and properties

### New functionality

Major enhancements are:
- Support for SOLIDWORKS MBD:
  - Publish to 3D PDF. See IModelDocExtension::PublishTo3DPDF, IModelDocExtension::GetMBD3DPdfData, IMBD3DPdfData, and ITextAndCustomProperty.
  - Create a general table annotation for 3D PDF. See IModelDocExtension::GetGeneralTableAnnotation.
  - Support for exporting decals and textures to 3D PDF. See the ITexture Interface section in this Help topic.
- Support scaling for high resolution screens with high resolution operating system scaling options. See:
  - ICommandGroup::IconList and ICommandGroup::MainIconList
  - ICommandManager::CreateFlyoutGroup2
  - IFlyoutGroup::IconList and IFlyoutGroup::MainIconList
  - IFrame::AddMenuPopupIcon3
  - IPropertyManagerPageBitmapButton::SetBitmapsByName3
  - ISldWorks::AddMenuItem5 and ISldWorks::AddToolbar5
  - ITaskpaneView::AddCustomButton2
- Get corresponding sketch contours, sketch segments, and annotations for a specific instance of a component in the context of an assembly. See the Example section in IComponent2::GetCorresponding.
- Get or set the properties of paragraphs in note annotations. See IParagraphs and IAnnotation::GetParagraphs.
- Get or set cross break feature data in sheet metal parts. See ICrossBreakFeatureData.
- Get or set indent feature data. See IIndentFeatureData.
- Get or set boundary feature data. See IBoundaryBossFeatureData.
- Get or set chain pattern feature data. See IFeatureManager::FeatureChainPattern and IChainPatternFeatureData.
- Insert a structural weldment feature using a configuration in a custom weldment profile and get or set the name of the configuration in a custom weldment profile for a structural member. See IFeatureManager::InsertStructuralWeldment5 and IStructuralMemberFeatureData::ConfigurationName.
- Get or set hole callout variables. See IDisplayDimension::GetHoleCalloutVariables, ICalloutVariable, ICalloutAngleVariable, ICalloutLengthVariable, and ICalloutStringVariable.
- Get or set gaps between center marks and extension lines, add center marks to a center mark set, get whether center marks are detached, get whether entities have detached center marks in a center mark set, reattach center marks to a center mark set, get the coordinates of center marks, and get whether the specified center mark in a center mark set is deleted. See the ICenterMark Interface section in this Help topic.
- Set gaps between center marks and extension lines when automatically inserting center marks. See IView::AutoInsertCenterMarks2.
- Get or set additional options for ray-trace rendering engines. See the IRayTraceRendererOptions Interface section in this Help topic.
- Make the child components of a component virtual when the component is made virtual. See IComponent2::MakeVirtual2.
- Get the name of the drawing zone for the specified x and y coordinates on the drawing sheet. See ISheet::GetDrawingZone.
- Reload the sheet format from the original sheet format template. See ISheet::ReloadTemplate.
- Support for these leader styles: Attach Leader Bottom, Attach Leader Center, Attach Leader Nearest, and Attach Leader Top. See swLeaderStyle_e.
- Set geometric tolerance values and datum references in GTol symbol frames. See IGTol::SetFrameValues2.
- Get or set whether to display hole sizes in hole tables using ANSI inch letters and drill numbers. See IHoleTable::ShowANSIInchLetterNumberDrillSizes.
- Get or set the message to display in the What's Wrong dialog when a non-embedded macro feature fails to rebuild due to missing files. See IMacroFeatureData::Provider.
- Get the actual mass properties of selected components in a model. See IModelDocExtension::GetMassProperties2.
- Get or set the Same as sheet specified in Document Properties check box on the Sheet Properties dialog. See ISheet::GetProperties2 and ISheet::SetProperties2.
- Specify whether to convert the inner loops of the selected faces to sketch entities on a sketch plane. See ISketchManager::SketchUseEdge3.
- Get the name of a sketch segment. See ISketchSegment::GetName.
- Get or set curvature continuous for a variable radius fillet feature. See IVariableFilletFeatureData2::CurvatureContinuous.
- Support for motion blur when rendering and saving animations using PhotoView 360. See IAVIParameter::MotionBlur, IAVIParameter::BlurLength, and IAVIParameter::BlurOffset.
- Support for capping the ends of sketch entities offset in a single direction and converting original sketch entities to construction sketch entities. See ISketchManager::SketchOffset2.
- Support for repairing all mates missing the same mate entity. See IAssemblyDoc::EditMate4.
- Modify watermarks in part and assembly documents. See INote::WatermarkNote, INote::WatermarkBehindGeometry, and INote::WatermarkTransparencyLevel.
- Support for shading surfaces from both sides and rounding sharp edges when applying an appearance or material to a model and rendering the model with PhotoView 360. See IAppearance::DoubleSided, IAppearance::RoundSharpEdges, IRenderMaterial::DoubleSided, and IRenderMateral::RoundSharpEdges.
- Get a top-level assembly component using its component ID. See IAssemblyDoc::GetComponentByID.
- Support for map and tear edges in surface-flatten features. See IFeatureManager::InsertFlattenSurface2, ISurfaceFlattenFeatureData::MapEdges, ISurfaceFlattenFeatureData::TearEdges, and ISurfaceFlattenFeatureData::ShouldMakeTears.
- Get or set whether to merge:
  - Arc segment bodies with adjacent bodies in a structural-member group. See IStructuralMemberGroup::MergeArcSegmentBodies.
  - Miter trimmed bodies in a structural-member group. See IStructualMemberGroup::MiterMergeCondition.
- Temporarily fix or group assembly components. See IAssemblyDoc::TemporaryFixGroup and IAssemblyDoc::TemporaryFixGroupExit.
- Insert a surface boundary feature that has a solid or surface body. See IFeatureManager::InsertNetBlend2.
- Get or set whether a linear dimension is foreshortened. See IDisplayDimension::Foreshortened.
- Get or set whether a surface trim feature is a solid body or a surface body. See IFeatureManager::SolidForTrim.
- Insert a DimXpert basic dimension. See IDimXpertPart::InsertBasicDimension.
- Support for renaming documents and updating references:
  - Fire an event when a document is about to be renamed. See DAssemblyDocEvents_PreRenameItemNotifyEventHandler and DPartDocEvents_PreRenameItemNotifyEventHandler.
  - Temporarily rename a component and get whether a document has renamed components. See IModelDocExtension::RenameDocument and IModelDocExtension::HasRenamedDocuments.
  - Update references to renamed files in unopened documents. See IRenamedDocumentReferences, DAssemblyDocEvents_RenamedDocumentNotifyEventHandler, and DPartDocEvents_RenamedDocumentNotifyEventHandler.
- Create a part that includes only the intersecting bodies, only the internal (hollow) regions between the intersecting regions, or both. See IFeatureManager::PreIntersect2.
- Get whether a spline is a style spline. Get or set the type of curve of a style spline and the degree of curve of a Bezier curve style spline. See ISketchSpline::IsStyleSpline, ISketchSpline::CurveType, and ISketchSpline::CurveDegree.
- Get or set whether to update a reference plane so that it is parallel to the screen. See IRefPlaneFeatureData::UpdatePlane.
- Get the skipped instances in the driving feature of a derived pattern feature. See IDerivedPatternFeatureData::DrivingFeatureSkippedItemArray.
- Get or set whether to transfer the material properties of a library feature when it is used as a structural member and get the name of the material of a library feature for a structural member. See IStructuralMemberFeatureData::TransferMaterial and IStructuralMemberFeatureData::LibraryProfileMaterial.
- Support for copying components with profile center mates in an assembly. See IAssemblyDoc::CopyWithMates2.

### New interfaces

#### IBoundaryBossFeatureData Interface

- IBoundaryBossFeatureData::AccessSelections
- IBoundaryBossFeatureData::AutoSelect
- IBoundaryBossFeatureData::D1CurveInfluence
- IBoundaryBossFeatureData::D1Curves
- IBoundaryBossFeatureData::D2CurveInfluence
- IBoundaryBossFeatureData::D2Curves
- IBoundaryBossFeatureData::FeatureScope
- IBoundaryBossFeatureData::FeatureScopeBodies
- IBoundaryBossFeatureData::FeatureScopeBodiesCount
- IBoundaryBossFeatureData::GetAlignmentType
- IBoundaryBossFeatureData::GetCurvesCount
- IBoundaryBossFeatureData::GetDirectionVector
- IBoundaryBossFeatureData::GetDraftAngle
- IBoundaryBossFeatureData::GetDraftAngleReverseDirection
- IBoundaryBossFeatureData::GetGuideTangencyType
- IBoundaryBossFeatureData::GetTangentApplyToAll
- IBoundaryBossFeatureData::GetTangentDirectionReversed
- IBoundaryBossFeatureData::GetTangentInfluence
- IBoundaryBossFeatureData::GetTangentLength
- IBoundaryBossFeatureData::IsThinFeature
- IBoundaryBossFeatureData::MergeResult
- IBoundaryBossFeatureData::MergeTangentFaces
- IBoundaryBossFeatureData::ReleaseSelectionAccess
- IBoundaryBossFeatureData::SetAlignmentType
- IBoundaryBossFeatureData::SetDirectionVector
- IBoundaryBossFeatureData::SetDraftAngle
- IBoundaryBossFeatureData::SetDraftAngleReverseDirection
- IBoundaryBossFeatureData::SetGuideTangencyType
- IBoundaryBossFeatureData::SetTangentApplyToAll
- IBoundaryBossFeatureData::SetTangentDirectionReversed
- IBoundaryBossFeatureData::SetTangentInfluence
- IBoundaryBossFeatureData::SetTangentLength
- IBoundaryBossFeatureData::ThinFeatureReversed
- IBoundaryBossFeatureData::ThinFeatureThickness
- IBoundaryBossFeatureData::ThinFeatureType
- IBoundaryBossFeatureData::TrimByD1

#### ICalloutAngleVariable Interface

- ICalloutAngleVariable::Angle

#### ICalloutLengthVariable Interface

- ICalloutLengthVariable::Length
- ICalloutLengthVariable::Precision
- ICalloutLengthVariable::TolerancePrecision

#### ICalloutStringVariable Interface

- ICalloutStringVariable::String

#### ICalloutVariable Interface

- ICalloutVariable::FitDisplayStyle
- ICalloutVariable::FitTextHeight
- ICalloutVariable::FitTextScale
- ICalloutVariable::FitType
- ICalloutVariable::FitUseTextScale
- ICalloutVariable::HoleFit
- ICalloutVariable::ShaftFit
- ICalloutVariable::ShowParenthesis
- ICalloutVariable::TextHeight
- ICalloutVariable::TextScale
- ICalloutVariable::ToleranceMax
- ICalloutVariable::ToleranceMin
- ICalloutVariable::ToleranceType
- ICalloutVariable::Type
- ICalloutVariable::UserReadableVariableName
- ICalloutVariable::UseTextScale
- ICalloutVariable::VariableName
- ICalloutVariable::VariableType

#### IChainPatternFeatureData Interface

- IChainPatternFeatureData::AccessSelections
- IChainPatternFeatureData::AlignMethod
- IChainPatternFeatureData::ClearGroup2Selections
- IChainPatternFeatureData::FillPath
- IChainPatternFeatureData::Group1FlipPlane
- IChainPatternFeatureData::Group1PathLink1
- IChainPatternFeatureData::Group1PathLink2
- IChainPatternFeatureData::Group1PathPlane
- IChainPatternFeatureData::Group1PatternComponent
- IChainPatternFeatureData::Group2FlipPlane
- IChainPatternFeatureData::Group2PathLink1
- IChainPatternFeatureData::Group2PathLink2
- IChainPatternFeatureData::Group2PathPlane
- IChainPatternFeatureData::Group2PatternComponent
- IChainPatternFeatureData::InstanceCount
- IChainPatternFeatureData::Options
- IChainPatternFeatureData::Path
- IChainPatternFeatureData::PathPlaneReference
- IChainPatternFeatureData::PitchMethod
- IChainPatternFeatureData::ReleaseSelectionAccess
- IChainPatternFeatureData::ReverseDirection
- IChainPatternFeatureData::SetEqualSpacing
- IChainPatternFeatureData::Spacing

#### ICrossBreakFeatureData Interface

- ICrossBreakFeatureData::AccessSelections
- ICrossBreakFeatureData::BreakAngle
- ICrossBreakFeatureData::BreakRadius
- ICrossBreakFeatureData::Face
- ICrossBreakFeatureData::ReleaseSelectionAccess
- ICrossBreakFeatureData::ReverseDirection

#### IIndentFeatureData Interface

- IIndentFeatureData::AccessSelections
- IIndentFeatureData::Clearance
- IIndentFeatureData::ClearanceDirection
- IIndentFeatureData::CutDirection
- IIndentFeatureData::GetBodiesCount
- IIndentFeatureData::IsCut
- IIndentFeatureData::ReleaseSelectionAccess
- IIndentFeatureData::SelectionState
- IIndentFeatureData::TargetBody
- IIndentFeatureData::Thickness
- IIndentFeatureData::ToolBodyRegion

#### IMBD3DPdfData Interface

- IMBD3DPdfData::ExcludeFromAnnotationView
- MBD3DPdfData::FilePath
- IMBD3DPdfData::GetBOMAreaCount
- IMBD3DPdfData::GetMoreViews
- IMBD3DPdfData::GetStandardViews
- IMBD3DPdfData::GetTextAndCustomProperties
- IMBD3DPdfData::SetBomTable
- IMBD3DPdfData::SetIndependentViewPort
- IMBD3DPdfData::SetMoreViews
- IMBD3DPdfData::SetStandardViews
- IMBD3DPdfData::ThemeName
- IMBD3DPdfData::ViewPdfAfterSaving

#### IParagraphs Interface

- IParagraphs::Count
- IParagraphs::CurrentParagraph
- IParagraphs::GetBulletsAndNumbering
- IParagraphs::GetFormatting
- IParagraphs::GetIndentation
- IParagraphs::GetText
- IParagraphs::GetTextSegmentCount
- IParagraphs::GetTextSegmentFormat
- IParagraphs::GetTextSegmentText
- IParagraphs::SetBulletsAndNumbering
- IParagraphs::SetFormatting
- IParagraphs::SetIndentation
- IParagraphs::SetTextSegmentFormat
- IParagraphs::UpdateParagraph

#### IRenamedDocumentReferences Interface

- IRenamedDocumentReferences::AddSearchFolder
- IRenamedDocumentReferences::CompletionAction
- IRenamedDocumentReferences::GetSearchPath
- IRenamedDocumentReferences::IncludeFileLocations
- IRenamedDocumentReferences::ReferencesArray
- IRenamedDocumentReferences::RemoveReference
- IRenamedDocumentReferences::RemoveSearchFolder
- IRenamedDocumentReferences::Search
- IRenamedDocumentReferences::UpdateWhereUsedReferences

#### ITextAndCustomProperty Interface

- ITextAndCustomProperty::CustomPropertyName
- ITextAndCustomProperty::Description
- ITextAndCustomProperty::IsCustomProperty
- ITextAndCustomProperty::Name
- ITextAndCustomProperty::Value

### New methods, properties, and delegates

#### IAnnotation Interface

- IAnnotation::GetParagraphs

#### IAppearanceSetting Interface

- IAppearanceSetting::DoubleSided
- IAppearanceSetting::RoundSharpEdges

#### IAssemblyDoc Interface

- DAssemblyDocEvents_PreRenameItemNotifyEventHandler
- DAssemblyDocEvents_RenamedDocumentNotifyEventHandler
- IAssemblyDoc::CopyWithMates2 (obsoletes IAssemblyDoc::CopyWithMates)
- IAssemblyDoc::EditMate4 (obsoletes IAssemblyDoc::EditMate3)
- IAssemblyDoc::GetComponentByID
- IAssemblyDoc::TemporaryFixGroup
- IAssemblyDoc::TemporaryFixGroupExit

#### IAVIParameter Interface

- IAVIParameter::BlurLength
- IAVIParameter::BlurOffset
- IAVIParameter::MotionBlur

#### IBomFeature Interface

- IBomFeature::Name

#### ICenterMark Interface

- ICenterMark::AddToCenterMarkGroup
- ICenterMark::Gap
- ICenterMark::GetPosition
- ICenterMark::HasDetachCenterMark
- ICenterMark::IsDeleted
- ICenterMark::IsDetached
- ICenterMark::ReattachToCenterMarkGroup
- ICenterMark::Select

#### ICommandGroup Interface

- ICommandGroup::IconList (obsoletes ICommandGroup::LargeIconList and ICommandGroup::SmallIconList)
- ICommandGroup::MainIconList (obsoletes ICommandGroup::LargeMainIcon and ICommandGroup::SmallMainIcon)

#### ICommandManager Interface

- ICommandManager::CreateFlyoutGroup2 (obsoletes ICommandManager::CreateFlyoutGroup)

#### IComponent2 Interface

- IComponent2::EnumBodies3 (obsoletes IComponent2::EnumBodies2)
- IComponent2::MakeVirtual2 (obsoletes IComponent2::MakeVirtual)

#### IDerivedPatternFeatureData Interface

- IDerivedPatternFeatureData::DrivingFeatureSkippedItemArray

#### IDimensionTolerance Interface

- IDimensionTolerance::FitType
- IDimensionTolerance::GetMaxValue2 (obsoletes IDimensionTolerance::GetMaxValue)
- IDimensionTolerance::GetMinValue2 (obsoletes IDimensionTolerance::GetMinValue)

#### IDimXpertPart Interface

- IDimXpertPart::InsertBasicDimension

#### IDisplayDimension Interface

- IDisplayDimension::Foreshortened
- IDisplayDimension::GetHoleCalloutVariables
- IDisplayDimension::SetPrecision3 (obsoletes IDisplayDimension::SetPrecision2)

#### IFeatureManager Interface

- IFeatureManager::FeatureChainPattern
- IFeatureManager::InsertFlattenSurface2 (obsoletes IFeatureManager::InsertFlattenSurface)
- IFeatureManager::InsertNetBlend2 (obsoletes IFeatureManager::InsertNetBlend)
- IFeatureManager::InsertStructuralWeldment5 (obsoletes IFeatureManager::InsertStructuralWeldment4)
- IFeatureManager::PreIntersect2 (obsoletes IFeatureManager::PreIntersect)
- IFeatureManager::SolidForTrim

#### IFlyoutGroup Interface

- IFlyoutGroup::IconList (obsoletes IFlyoutGroup::LargeIconList and IFlyoutGroup::SmallIconList)
- IFlyoutGroup::MainIconList (obsoletes IFlyoutGroup::LargeMainIcon and IFlyoutGroup::SmallMainIcon)

#### IFrame Interface

- IFrame::AddMenuPopupIcon3 (obsoletes IFrame::AddMenuPopupIcon2)

#### IGtol Interface

- IGtol::GetFrameSymbols3 (obsoletes IGtol::GetFrameSymbols2 and IGtol::IGetFrameSymbols2)
- IGtol::SetFrameValues2 (obsoletes IGtol::SetFrameValues)

#### IHoleTable Interface

- IHoleTable::ShowANSIInchLetterNumberDrillSizes

#### IMacroFeatureData Interface

- IMacroFeatureData::Provider

#### IModelDocExtension Interface

- IModelDocExtension::GetGeneralTableAnnotation
- IModelDocExtension::GetMassProperties2 (obsoletes IModelDocExtension::GetMassProperties)
- IModelDocExtension::GetMBD3DPdfData
- IModelDocExtension::HasRenamedDocuments
- IModelDocExtension::PublishTo3DPDF
- IModelDocExtension::RenameDocument

#### INote Interface

- INote::WatermarkBehindGeometry
- INote::WatermarkNote
- INote::WatermarkTransparencyLevel

#### IPartDoc Interface

- DPartDocEvents_PreRenameItemNotifyEventHandler
- DPartDocEvents_RenamedDocumentNotifyEventHandler

#### IPropertyManagerPageBitmapButton Interface

- IPropertyManagerPageBitmapButton::SetBitmapsByName3 (obsoletes IPropertyManagerPageBitmapButton::SetBitmapsByName2)

#### IRayTraceRendererOptions Interface

- IRayTraceRendererOptions::AlphaOutput
- IRayTraceRendererOptions::CausticAmount
- IRayTraceRendererOptions::CausticQuality
- IRayTraceRendererOptions::ClientWorkload
- IRayTraceRendererOptions::ContourCartoonRenderingEnabled (obsoletes IRayTraceRendererOptions::ContourEnabled)
- IRayTraceRendererOptions::CustomRenderSettings
- IRayTraceRendererOptions::DirectCaustics
- IRayTraceRendererOptions::Gamma
- IRayTraceRendererOptions::HasCartoonEdges
- IRayTraceRendererOptions::HasCartoonShading
- IRayTraceRendererOptions::IncludeAnnotationsInRendering
- IRayTraceRendererOptions::NetworkRendering
- IRayTraceRendererOptions::NetworkSharedDirectory
- IRayTraceRendererOptions::NumberOfReflections
- IRayTraceRendererOptions::NumberOfRefractions
- IRayTraceRendererOptions::OutputAmbientOcclusion
- IRayTraceRendererOptions::RenderAnnotationsToSeparateImage
- IRayTraceRendererOptions::RenderType
- IRayTraceRendererOptions::SendDataForNetworkJob
- IRayTraceRendererOptions::UpdateGraphics

#### IRefPlaneFeatureData Interface

- IRefPlaneFeatureData::UpdatePlane

#### IRenderMaterial Interface

- IRenderMaterial::DoubleSided
- IRenderMaterial::RoundSharpEdges

#### ISheet Interface

- ISheet::GetDrawingZone
- ISheet::GetProperties2 (obsoletes ISheet::GetProperties and ISheet::IGetProperties)
- ISheet::ReloadTemplate
- ISheet::SetProperties2 (obsoletes ISheet::SetProperties)

#### ISketchManager Interface

- ISketchManager::SketchOffset2 (obsoletes ISketchManager::SketchOffset)
- ISketchManager::SketchUseEdge3 (obsoletes ISketchManager::SketchUseEdge2)

#### ISketchSegment Interface

- ISketchSegment::GetName

#### ISketchSpline Interface

- ISketchSpline::CurveDegree
- ISketchSpline::CurveType
- ISketchSpline::IsStyleSpline

#### ISldWorks Interface

- ISldWorks::AddMenuItem5 (obsoletes ISldWorks::AddMenuItem4)
- ISldWorks::AddToolbar5 (obsoletes ISldWorks::AddToolbar4)

#### IStructuralMemberFeatureData Interface

- IStructuralMemberFeatureData::ConfigurationName
- IStructuralMemberFeatureData::LibraryProfileMaterial
- IStructuralMemberFeatureData::TransferMaterial

#### IStructuralMemberGroup Interface

- IStructuralMemberGroup::MergeArcSegmentBodies
- IStructuralMemberGroup::MiterMergeCondition

#### ISurfaceFlattenFeatureData Interface

- ISurfaceFlattenFeatureData::MapEdges
- ISurfaceFlattenFeatureData::ShouldMakeTears
- ISurfaceFlattenFeatureData::TearEdges

#### ITaskpaneView Interface

- ITaskpaneView::AddCustomButton2 (obsoletes ITaskpaneView::AddCustomButton)

#### ITexture Interface

- ITexture::DecalType
- ITexture::IgnoreColorMaterial
- ITexture::TransX
- ITexture::TransY
- ITexture::UDir
- ITexture::VDir
- ITexture::VScale

#### IVariableFilletFeatureData2 Interface

- IVariableFilletFeatureData2::CurvatureContinuous

#### IView Interface

- IView::AutoInsertCenterMarks2 (obsoletes IView::AutoInsertCenterMarks)

### Obsoleted methods and properties

#### IAssemblyDoc Interface

- IAssemblyDoc::CopyWithMates (superseded by IAssemblyDoc::CopyWithMates2)
- IAssemblyDoc::EditMate3 (superseded by IAssemblyDoc::EditMate4)

#### ICommandGroup Interface

- ICommandGroup::LargeIconList (superseded by ICommandGroup::IconList)
- ICommandGroup::LargeMainIcon (superseded by ICommandGroup::MainIconList)
- ICommandGroup::SmallIconList (superseded by ICommandGroup::IconList)
- ICommandGroup::SmallMainIcon (superseded by ICommandGroup::MainIconList)

#### ICommandManager Interface

- ICommandManager::CreateFlyoutGroup (superseded by ICommandManager::CreateFlyoutGroup2)

#### IComponent2 Interface

- IComponent2::EnumBodies2 (superseded by IComponent2::EnumBodies3)
- IComponent2::MakeVirtual (superseded by IComponent2::MakeVirtual2)

#### IDimensionTolerance Interface

- IDimensionTolerance::GetMaxValue (superseded by IDimensionTolerance::GetMaxValue2)
- IDimensionTolerance::GetMinValue (superseded by IDimensionTolerance::GetMinValue2)

#### IDisplayDimension Interface

- IDisplayDimension::SetPrecision2 (superseded by IDisplayDimension::SetPrecision3)

#### IFeatureManager Interface

- IFeatureManager::InsertFlattenSurface (superseded by IFeatureManager::InsertFlattenSurface2)
- IFeatureManager::InsertNetBlend (superseded by IFeatureManager::InsertNetBlend2)
- IFeatureManager::InsertStructuralWeldment4 (superseded by IFeatureManager::InsertStructuralWeldment5)
- IFeatureManager::PreIntersect (superseded by IFeatureManager::PreIntersect2)

#### IFlyoutGroup Interface

- IFlyoutGroup::LargeIconList (superseded by IFlyoutGroup::IconList)
- IFlyoutGroup::LargeMainIcon (superseded by IFlyoutGroup::MainIconList)
- IFlyoutGroup::SmallIconList (superseded by IFlyoutGroup::IconList)
- IFlyoutGroup::SmallMainIcon (superseded by IFlyoutGroup::MainIconList)

#### IFrame Interface

- IFrame::AddMenuPopupIcon2 (superseded by IFrame::AddMenuPopupIcon3)

#### IGtol Interface

- IGtol::GetFrameSymbols2 and IGtol::IGetFrameSymbols2 (superseded by IGtol::GetFrameSymbols3)
- IGtol::SetFrameValues (superseded by IGtol::SetFrameValues2)

#### IModelDocExtension Interface

- IModelDocExtension::GetMassProperties (superseded by IModelDocExtension::GetMassProperties2)

#### IPropertyManagerPageBitmapButton Interface

- IPropertyManagerPageBitmapButton::SetBitmapsByName2 (superseded by IPropertyManagerPageBitmapButton::SetBitmapsByName3)

#### IRayTraceRendererOptions Interface

- IRayTraceRendererOptions::ContourEnabled (superseded by IRayTraceRendererOptions::ContourCartoonRenderingEnabled)

#### ISheet Interface

- ISheet::GetProperties (superseded by ISheet::GetProperties2)
- ISheet::IGetProperties (superseded by ISheet::GetProperties2)
- ISheet::SetProperties (superseded by ISheet::SetProperties2)

#### ISketchManager Interface

- ISketchManager::SketchOffset (superseded by ISketchManager::SketchOffset2)
- ISketchManager::SketchUseEdge2 (superseded by ISketchManager::SketchUseEdge3)

#### ISldWorks Interface

- ISldWorks::AddMenuItem4 (superseded by ISldWorks::AddMenuItem5)
- ISldWorks::AddToolbar4 (superseded by ISldWorks::AddToolbar5)

#### ITaskpaneView Interface

- ITaskpaneView::AddCustomButton (superseded by ITaskpaneView::AddCustomButton2)

#### IView Interface

- IView::AutoInsertCenterMarks (superseded by IView::AutoInsertCenterMarks2)
