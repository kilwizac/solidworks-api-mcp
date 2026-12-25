---
type: pattern
title: Release Notes 2019
categories: [documents]
---

# Release Notes 2019

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2019.

## Service Pack 4

### New methods

#### ISketchManager Interface

- ISketchManager::InsertSketchPicture2 (obsoletes ISketchManager::InsertSketchPicture)

### Obsoleted methods

#### ISketchManager Interface

- ISketchManager::InsertSketchPicture (supserseded by ISketchManager::InsertSketchPicture2)

## Service Pack 1

### New methods

#### IDisplayData Interface

- IDisplayData::GetTextPlaneAtIndex

#### IModelDocExtension Interface

- IModelDocExtension::SaveAs2 (obsoletes IModelDocExtension::SaveAs)

### Obsoleted methods

#### IModelDocExtension Interface

- IModelDocExtension::SaveAs (superseded by IModelDocExtension::SaveAs2)

## Service Pack 0

- New and changed functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted methods, properties, and delegates

### New and changed functionality

#### Complete redesign of the assembly mate API

- The new design allows you to create an assembly mate with a smaller subset of parameters and then extend or modify it using a mate-specific feature data object.
- SOLIDWORKS 2019 completes the redesign with new standard and mechanical mate APIs. See ICamFollowerMateFeatureData, ICoincidentMateFeatureData, IConcentricMateFeatureData, IGearMateFeatureData, IHingeMateFeatureData, ILockMateFeatureData, IParallelMateFeatureData, IPerpendicularMateFeatureData, IRackPinionMateFeatureData, IScrewMateFeatureData, ISlotMateFeatureData, ITangentMateFeatureData, and IUniversalJointMateFeatureData.
- SOLIDWORKS 2018 redesigned the advanced mate APIs: See IAngleMateFeatureData, IDistanceMateFeatureData, ILinearCouplerMateFeatureData, IProfileCenterMateFeatureData, ISymmetricMateFeatureData, and IWidthMateFeatureData.
- IAssemblyDoc::CreateMate now supersedes IAssemblyDoc::AddMate5.
- IAssemblyDoc::EditMate4 is now obsolete. Read the Remarks in each standard, advanced, and mechanical mate feature data interface to learn how to edit respective mates in the new design.
- Get or set whether an angle or distance mate is a limit mate. See IAngleMateFeatureData::IsAdvancedMate and IDistanceMateFeatureData::IsAdvancedMate.
- Get the error status of an assembly mate. See IMateFeatureData::ErrorStatus.

#### Complete redesign of the pattern feature API

- The new design allows you to create a pattern feature with a smaller subset of parameters and then extend or modify it using a pattern-specific feature data object.
- The following pattern features (pattern-specific feature data objects) are affected by this redesign:
  - Chain component (IChainPatternFeatureData)
  - Circular (ICircularPatternFeatureData)
  - Circular component (ILocalCircularPatternFeatureData)
  - Curve-driven (ICurveDrivenPatternFeatureData)
  - Curve-driven component (ILocalCurvePatternFeatureData)
  - Derived-driven (IDerivedPatternFeatureData)
  - Fill (IFillPatternFeatureData)
  - Linear (ILinearPatternFeatureData)
  - Linear component (ILocalLinearPatternFeatureData)
  - Sketch-driven (ISketchPatternFeatureData)
  - Sketch-driven component (ILocalSketchPatternFeatureData)
  - Table (ITablePatternFeatureData)
  - Variable/Dimension (IDimPatternFeatureData)
- IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature now supersede the following pattern feature creation methods:
  - IAssemblyDoc::InsertDerivedPattern
  - IFeatureManager::FeatureAdvancedTableDrivenPattern
  - IFeatureManager::FeatureChainPattern
  - IFeatureManager::FeatureCircularPattern5
  - IFeatureManager::FeatureFillPattern
  - IFeatureManager::FeatureLinearPattern5
  - IFeatureManager::FeatureLocalCurveDrivenPattern
  - IFeatureManager::FeatureLocalSketchDrivenPattern
  - IFeatureManager::FeatureSketchDrivenPattern
  - IFeatureManager::InsertDerivedPattern2
  - IFeatureManager::InsertTableDrivenPattern2
  - IModelDoc2::FeatureCurvePattern
- Get or set more properties on linear, linear component, and circular component pattern features. See ILinearPatternFeatureData, ILocalLinearPatternFeatureData, and ILocalCircularPatternFeatureData in New methods, properties, and delegates.

#### Complete redesign of sheet metal Normal Cut feature API

- The new design allows you to create a sheet metal normal cut feature using a small subset of parameters and then extend or modify it using its feature data interface. See IFeatureManager::CreateDefinition, IFeatureManager::CreateFeature, ISMNormalCutGroupData, and ISMNormalCutFeatureData2.
- IFeatureManager::AddSMNormalCut, IFeatureManager::AddSMNormalCutType, and IFeatureManager::FinishSMNormalCut are nowobsolete.

#### High-efficiency collision detection

- Create multiple groups of components within which interferences are ignored.
- Apply temporary transforms to those components for interference detection.
- Reuse groups for multiple interference detection tests within a session.
- See ICollision, ICollisionDetectionGroup, ICollisionDetectionManager, and ISldWorks::GetCollisionDetectionManager.

#### Semantic Product and Manufacturing Information (PMI)

- Get semantic Product and Manufacturing Information (PMI) from STEP 242 models. See IPMIDatumData, IPMIDatumFeature, IPMIDatumTarget, IPMIDimensionData, IPMIDimensionItem, IPMIFrameData, IPMIGtolBoxData, IPMIGtolData, IPMIGtolFrameDatum, IAnnotation::GetPMIData, and IAnnotation::GetPMIType.
- Note annotations, hole fit, and shaft fit are not supported.

#### Other major enhancements

- Get or set more table column types, including the equation-driven type. See ITableAnnotation::EvaluateCellEquation, ITableAnnotation::GetCellEquation, ITableAnnotation::SetCellEquation, ITableAnnotation::GetColumnType3, and ITableAnnotation::SetColumnType3.
- Get data from the Hole Wizard database. See ISldWorks::GetHoleStandardsData, IHoleDataTable, and IHoleStandardsData.
- Access bounding box feature data. See IBoundingBoxFeatureData.
- Access ground plane feature data. See IGroundPlaneFeatureData.
- Access tab and slot feature data. See ITabAndSlotFeatureData and ITabAndSlotGroupData.
- Create a geodesic sketch offset along the curvature of a surface. See IModelDocExtension::GeodesicSketchOffset.
- Specify whether to include a specified component when saving an assembly as a part. See IAssemblyDoc::CompConfigProperties6.
- Get or set whether to load external references in memory when opening a document. See IDocumentSpecification::LoadExternalReferencesInMemory.
- Get or set whether to generate a display list for a part's configuration. See IConfiguration::LargeDesignReviewMark.
- Get an annotation's text scale in the 3D View. See IView3D::Get3DViewAnnotationTextScale.
- Get a component's suppression state or, if an internal ID mismatch exists, an error code. See IComponent2::GetSuppression2.
- Get a file's open status when notified that a file is being opened. DSldWorksEvents_ReferencedFilePreNotify2EventHandler.
- Get or set whether to exclude a component from the bills of materials in specified configurations. See IComponent2::GetExcludeFromBOM2 and IComponent2::SetExcludeFromBOM2.
- Get or set the orientation of text in table cells. See ITableAnnotation::GetCellTextOrientation and ITableAnnotation::SetCellTextOrientation.
- Convert an existing balloon to a stacked balloon. See INote::MakeStackedBalloon.
- Get or set whether to enable the pushpin of an add-in's callout. See ICallout::EnablePushPin.
- Insert a delete hole feature for selected hole edges on a surface. See IFeatureManager::InsertDeleteHoleForSurface.
- Get or set whether to bidirectionally project a sketch onto one or more faces. See IProjectionCurveFeatureData::Bidirectional.
- Get or set whether to enable Select Identical Components in the context menu of a PropertyManager page selection box. See IPropertyManagerPageSelectionbox::EnableSelectIdenticalComponents.
- Get the edges of sketch text rendered with "stick" or single line fonts such as OLF SimpleSansOC. See ISketchText::GetEdges2.
- Upgrade cosmetic thread features in legacy models to the new cosmetic thread architecture. See IModelDocExtension::UpgradeLegacyCThreads.
- Copy a body, optionally copying its face IDs. See IBody2::Copy2.
- Create a bend table for the flat pattern of a sheet metal part. See IPartDoc::InsertBendTable.
- Set the transform and solve for the mates of a component in either its active configuration or all of its configurations. See IComponent2::SetTransformAndSolve3.
- Get or set the reference axis with which to dimension the location of a face with respect to another locating feature. See IDimXpertDimensionOption::DimensionPositionOption2.
- Insert a part in one of its configurations into another part. See IPartDoc::InsertPart3.
- Get mate information when notified that one or more mates have been added to an assembly. See DAssemblyDocEvents_AddMatePostNotify2EventHandler.
- Get the annotation views assigned to a 3D View. See IView3D::AnnotationViews2.
- Get whether a spline is rational or non-rational. See ISketchSpline::IsRationalCurve.
- If a spline is non-rational, make it rational. See ISketchSpline::MakeRational.
- If a spline is rational, get or set the weights of its control vertexes. See ISketchSpline::GetControlVertexWeights and ISketchSpline::SetControlVertexWeights.
- Specify hole tag numbering, hole tag type, and manual hole tags when inserting a hole table in a drawing view. See IView::InsertHoleTable3.
- Assign a prefix to manual tags in the hole table of a drawing view. See IHoleTable::AssignTagPrefix.
- Save a BOM table annotation as an Excel document. See IBomTableAnnotation::SaveAsExcel.
- Insert bend notes for the specified flat-pattern feature of a sheet metal part. See IPartDoc::InsertBendNotes.
- Import the tolerance scheme of a specified file to a specified configuration of an open model. See IDimXpertPart::ImportScheme.

### New interfaces

#### IBoundingBoxFeatureData Interface

- IBoundingBoxFeatureData::AccessSelections
- IBoundingBoxFeatureData::IncludeEnvelopeComponents
- IBoundingBoxFeatureData::IncludeHiddenBodies
- IBoundingBoxFeatureData::IncludeHiddenComponents
- IBoundingBoxFeatureData::IncludeSurfaces
- IBoundingBoxFeatureData::PlanarEntity
- IBoundingBoxFeatureData::ReferenceFaceOrPlane
- IBoundingBoxFeatureData::ReleaseSelectionAccess

#### ICamFollowerMateFeatureData Interface

- ICamFollowerMateFeatureData::EntitiesToMate
- ICamFollowerMateFeatureData::MateAlignment

#### ICoincidentMateFeatureData Interface

- ICoincidentMateFeatureData::EntitiesToMate
- ICoincidentMateFeatureData::MateAlignment
- ICoincidentMateFeatureData::PickPoints

#### ICollision Interface

- ICollision::GetComponents
- ICollision::GetTransforms
- ICollision::IsPenetrating

#### ICollisionDetectionGroup Interface

- ICollisionDetectionGroup::ApplyTransforms
- ICollisionDetectionGroup::GetComponentCount
- ICollisionDetectionGroup::GetComponents
- ICollisionDetectionGroup::GetTransforms
- ICollisionDetectionGroup::RemoveAllTransforms
- ICollisionDetectionGroup::SetComponents

#### ICollisionDetectionManager Interface

- ICollisionDetectionManager::CreateGroup
- ICollisionDetectionManager::GetAssembly
- ICollisionDetectionManager::GetCollisions
- ICollisionDetectionManager::GetGroup
- ICollisionDetectionManager::GetGroupCount
- ICollisionDetectionManager::GraphicsRedrawEnabled
- ICollisionDetectionManager::IsCollisionPresent
- ICollisionDetectionManager::RemoveGroup
- ICollisionDetectionManager::SetAssembly

#### IConcentricMateFeatureData Interface

- IConcentricMateFeatureData::EntitiesToMate
- IConcentricMateFeatureData::LockRotation
- IConcentricMateFeatureData::MateAlignment
- IConcentricMateFeatureData::PickPoints

#### IGearMateFeatureData Interface

- IGearMateFeatureData::EntitiesToMate
- IGearMateFeatureData::GearRatioDenominator
- IGearMateFeatureData::GearRatioNumerator
- IGearMateFeatureData::Reverse

#### IGroundPlaneFeatureData Interface

- IGroundPlaneFeatureData::AccessSelections
- IGroundPlaneFeatureData::PlanarEntity
- IGroundPlaneFeatureData::ReleaseSelectionAccess
- IGroundPlaneFeatureData::ReverseDirection

#### IHingeMateFeatureData Interface

- IHingeMateFeatureData::Angle
- IHingeMateFeatureData::AngleSelection
- IHingeMateFeatureData::EntitiesToMate
- IHingeMateFeatureData::MateAlignment
- IHingeMateFeatureData::MaxVal
- IHingeMateFeatureData::MinVal

#### IHoleDataTable Interface

- IHoleDataTable::FastenerID
- IHoleDataTable::GetCellData
- IHoleDataTable::GetColumnNames
- IHoleDataTable::GetRowCount
- IHoleDataTable::GetRowData
- IHoleDataTable::StandardName
- IHoleDataTable::TableTypeID

#### IHoleStandardsData Interface

- IHoleStandardsData::GetFastenerTable
- IHoleStandardsData::GetFastenerTableTypes
- IHoleStandardsData::GetFastenerTypes
- IHoleStandardsData::GetHoleStandards

#### ILockMateFeatureData Interface

- ILockMateFeatureData::EntitiesToMate

#### IParallelMateFeatureData Interface

- IParallelMateFeatureData::EntitiesToMate
- IParallelMateFeatureData::MateAlignment
- IParallelMateFeatureData::PickPoints

#### IPerpendicularMateFeatureData Interface

- IPerpendicularMateFeatureData::EntitiesToMate
- IPerpendicularMateFeatureData::PickPoints

#### IPMIDatumData Interface

- IPMIDatumData::GetDatumFeature
- IPMIDatumData::GetDatumTarget
- IPMIDatumData::GetDatumType

#### IPMIDatumFeature Interface

- IPMIDatumFeature::Label
- IPMIDatumFeature::LeaderAndAnchorStyle
- IPMIDatumFeature::LeaderBendLength
- IPMIDatumFeature::Shape
- IPMIDatumFeature::Text

#### IPMIDatumTarget Interface

- IPMIDatumTarget::AreaStyle
- IPMIDatumTarget::Diameter
- IPMIDatumTarget::GetDatumTargetReferences
- IPMIDatumTarget::Height
- IPMIDatumTarget::MovableStyle
- IPMIDatumTarget::SymbolStyle
- IPMIDatumTarget::Unit
- IPMIDatumTarget::Width

#### IPMIDimensionData Interface

- IPMIDimensionData::DimensionText
- IPMIDimensionData::GetDimensionItemAtIndex
- IPMIDimensionData::GetDimensionItemCount

#### IPMIDimensionItem Interface

- IPMIDimensionItem::AdditionalSymbol
- IPMIDimensionItem::CalloutText
- IPMIDimensionItem::InstanceCount
- IPMIDimensionItem::IsReferenceOnly
- IPMIDimensionItem::MaxVariation
- IPMIDimensionItem::MinVariation
- IPMIDimensionItem::Prefix
- IPMIDimensionItem::Suffix
- IPMIDimensionItem::Symbol
- IPMIDimensionItem::TolerancePrecision
- IPMIDimensionItem::TolType
- IPMIDimensionItem::Unit
- IPMIDimensionItem::Value
- IPMIDimensionItem::ValuePrecision

#### IPMIFrameData Interface

- IPMIFrameData::FrameNumber
- IPMIFrameData::GeometricCharacteristic
- IPMIFrameData::GetGtolBoxAtIndex
- IPMIFrameData::GetGtolBoxCount
- IPMIFrameData::GetGtolDatumAtIndex
- IPMIFrameData::GetGtolDatumCount

#### IPMIGtolBoxData Interface

- IPMIGtolBoxData::GetAdditionalSymbols
- IPMIGtolBoxData::GetTolTypes
- IPMIGtolBoxData::GetTolTypeValues
- IPMIGtolBoxData::MaterialModifier
- IPMIGtolBoxData::TolerancePerUnitType
- IPMIGtolBoxData::TolerancePerUnitValue1
- IPMIGtolBoxData::TolerancePerUnitValue2
- IPMIGtolBoxData::ToleranceZoneModifier
- IPMIGtolBoxData::TolValue
- IPMIGtolBoxData::Unit

#### IPMIGtolData Interface

- IPMIGtolData::GetFirstPoint
- IPMIGtolData::GetFrameAtIndex
- IPMIGtolData::GetFrameCount
- IPMIGtolData::GetSecondPoint
- IPMIGtolData::GetText
- IPMIGtolData::GetTextBelowFrames
- IPMIGtolData::InstanceCount
- IPMIGtolData::IsComposite
- IPMIGtolData::LeaderLocation
- IPMIGtolData::LeaderModifier
- IPMIGtolData::LeaderStyle
- IPMIGtolData::LeaderType

#### IPMIGtolFrameDatum Interface

- IPMIGtolFrameDatum::Datum
- IPMIGtolFrameDatum::DatumLinked1
- IPMIGtolFrameDatum::DatumLinked2
- IPMIGtolFrameDatum::DatumLinkedModifier1
- IPMIGtolFrameDatum::DatumLinkedModifier2
- IPMIGtolFrameDatum::DatumLinkedModifierValue1
- IPMIGtolFrameDatum::DatumLinkedModifierValue2
- IPMIGtolFrameDatum::DatumModifier
- IPMIGtolFrameDatum::DatumModifierValue

#### IRackPinionMateFeatureData Interface

- IRackPinionMateFeatureData::DiameterType
- IRackPinionMateFeatureData::DiameterVal
- IRackPinionMateFeatureData::EntitiesToMate
- IRackPinionMateFeatureData::Reverse

#### IScrewMateFeatureData Interface

- IScrewMateFeatureData::EntitiesToMate
- IScrewMateFeatureData::MateAlignment
- IScrewMateFeatureData::Reverse
- IScrewMateFeatureData::RevolutionType
- IScrewMateFeatureData::RevolutionVal

#### ISlotMateFeatureData Interface

- ISlotMateFeatureData::Constraint
- ISlotMateFeatureData::Distance
- ISlotMateFeatureData::EntitiesToMate
- ISlotMateFeatureData::FlipDirection
- ISlotMateFeatureData::MateAlignment
- ISlotMateFeatureData::Percent

#### ISMNormalCutFeatureData2 Interface (obsoletes ISMNormalCutFeatureData)

- ISMNormalCutFeatureData2::AccessSelections
- ISMNormalCutFeatureData2::AutoPropagation
- ISMNormalCutFeatureData2::CreateGroup
- ISMNormalCutFeatureData2::CutDirection
- ISMNormalCutFeatureData2::DeleteGroupByName
- ISMNormalCutFeatureData2::GetGroupByName
- ISMNormalCutFeatureData2::GetGroupNames
- ISMNormalCutFeatureData2::LayerAdjustmentValue
- ISMNormalCutFeatureData2::LinkToKFactor
- ISMNormalCutFeatureData2::NormalCutParameters
- ISMNormalCutFeatureData2::OffsetPlaneReference
- ISMNormalCutFeatureData2::OptimizeGeometry
- ISMNormalCutFeatureData2::ReleaseSelectionAccess

#### ISMNormalCutGroupData Interface

- ISMNormalCutGroupData::Faces
- ISMNormalCutGroupData::GetGroupName

#### ITabAndSlotFeatureData Interface

- ITabAndSlotFeatureData::AccessSelections
- ITabAndSlotFeatureData::ReleaseSelectionAccess
- ITabAndSlotFeatureData::SelectionAddNewGroup
- ITabAndSlotFeatureData::SelectionGetGroups

#### ITabAndSlotGroupData Interface

- ITabAndSlotGroupData::D1OffsetFromStart
- ITabAndSlotGroupData::D2OffsetFromEnd
- ITabAndSlotGroupData::Offset
- ITabAndSlotGroupData::SelectionEndReferencePoint
- ITabAndSlotGroupData::SelectionSlotFace
- ITabAndSlotGroupData::SelectionStartReferencePoint
- ITabAndSlotGroupData::SelectionTabEdge
- ITabAndSlotGroupData::SlotClearance
- ITabAndSlotGroupData::Spacing
- ITabAndSlotGroupData::SpacingNumberOfInstances
- ITabAndSlotGroupData::SpacingType
- ITabAndSlotGroupData::TabChamferEdgeTreatmentValue
- ITabAndSlotGroupData::TabEdgesType
- ITabAndSlotGroupData::TabFace
- ITabAndSlotGroupData::TabFilletEdgeTreatmentValue
- ITabAndSlotGroupData::TabHeightType
- ITabAndSlotGroupData::TabHeightValue
- ITabAndSlotGroupData::TabLength
- ITabAndSlotGroupData::TabOffsetValue
- ITabAndSlotGroupData::TabReverseDirection
- ITabAndSlotGroupData::TabThickness

#### ITangentMateFeatureData Interface

- ITangentMateFeatureData::EntitiesToMate
- ITangentMateFeatureData::MateAlignment
- ITangentMateFeatureData::PickPoints

#### IUniversalJointMateFeatureData Interface

- IUniversalJointMateFeatureData::DefineJointPoint
- IUniversalJointMateFeatureData::EntitiesToMate
- IUniversalJointMateFeatureData::JointPoint

### New methods, properties, and delegates

#### DimXpert

- IDimXpertPart::ImportScheme

#### DAssemblyDocEvents

- DAssemblyDocEvents_AddMatePostNotify2EventHandler (obsoletes DAssemblyDocEvents_AddMatePostNotifyEventHandler)

#### DSldWorksEvents

- DSldWorksEvents_ReferencedFilePreNotify2EventHandler (obsoletes DSldWorksEvents_ReferencedFilePreNotifyEventHandler)

#### IAngleMateFeatureData Interface

- IAngleMateFeatureData::IsAdvancedMate

#### IAnnotation Interface

- IAnnotation::GetPMIData
- IAnnotation::GetPMIType

#### IAssemblyDoc Interface

- IAssemblyDoc::CompConfigProperties6 (obsoletes IAssemblyDoc::CompConfigProperties5)

#### IBody2 Interface

- IBody2::Copy2 (obsoletes IBody2::Copy)

#### IBomTableAnnotation Interface

- IBomTableAnnotation::SaveAsExcel

#### ICallout Interface

- ICallout::EnablePushPin

#### IComponent2 Interface

- IComponent2::GetExcludeFromBOM2 (obsoletes IComponent2::ExcludeFromBOM)
- IComponent2::GetSuppression2 (obsoletes IComponent2::GetSuppression)
- IComponent2::SetExcludeFromBOM2 (obsoletes IComponent2::ExcludeFromBOM)
- IComponent2::SetTransformAndSolve3 (obsoletes IComponent2::SetTransformAndSolve2)

#### IDimXpertDimensionOption Interface

- IDimXpertDimensionOption::DimensionPositionOption2 (obsoletes IDimXpertDimensionOption::DimensionPositionOption)

#### IDistanceMateFeatureData Interface

- IDistanceMateFeatureData::IsAdvancedMate

#### IDocumentSpecification Interface

- IDocumentSpecification::LoadExternalReferencesInMemory

#### IFeatureManager Interface

- IFeatureManager::InsertDeleteHoleForSurface (obsoletes IModelDoc2::InsertDeleteHole)

#### IHoleTable Interface

- IHoleTable::AssignTagPrefix

#### ILinearPatternFeatureData Interface

- ILinearPatternFeatureData::D1EndCondition
- ILinearPatternFeatureData::D1EndReference
- ILinearPatternFeatureData::D1EndRefOffset
- ILinearPatternFeatureData::D1EndRefReverseOffset
- ILinearPatternFeatureData::D1EndSeedReference
- ILinearPatternFeatureData::D1EndUseSeedReference
- ILinearPatternFeatureData::D1EndUseSpacing
- ILinearPatternFeatureData::D2EndCondition
- ILinearPatternFeatureData::D2EndReference
- ILinearPatternFeatureData::D2EndRefOffset
- ILinearPatternFeatureData::D2EndRefReverseOffset
- ILinearPatternFeatureData::D2EndSeedReference
- ILinearPatternFeatureData::D2EndUseSeedReference
- ILinearPatternFeatureData::D2EndUseSpacing

#### ILocalCircularPatternFeatureData Interface

- ILocalCircularPatternFeatureData::EqualSpacing
- ILocalCircularPatternFeatureData::SynchronizeFlexibleComponents

#### ILocalLinearPatternFeatureData Interface

- ILocalLinearPatternFeatureData::D2PatternSeedOnly
- ILocalLinearPatternFeatureData::SynchronizeFlexibleComponents

#### IMateFeatureData Interface

- IMateFeatureData::ErrorStatus

#### IModelDocExtension Interface

- IModelDocExtension::GeodesicSketchOffset
- IModelDocExtension::UpgradeLegacyCThreads

#### INote Interface

- INote::MakeStackedBalloon

#### IPartDoc Interface

- IPartDoc::InsertBendNotes
- IPartDoc::InsertBendTable
- IPartDoc::InsertPart3 (obsoletes IPartDoc::InsertPart2)

#### IProjectionCurveFeatureData Interface

- IProjectionCurveFeatureData::Bidirectional

#### IPropertyManagerPageSelectionbox Interface

- IPropertyManagerPageSelectionbox::EnableSelectIdenticalComponents

#### ISketchSpline Interface

- ISketchSpline::GetControlVertexWeights
- ISketchSpline::IsRationalCurve
- ISketchSpline::MakeRational
- ISketchSpline::SetControlVertexWeights

#### ISketchText Interface

- ISketchText::GetEdges2 (obsoletes ISketchText::GetEdges)

#### ISldWorks Interface

- ISldWorks::GetCollisionDetectionManager
- ISldWorks::GetHoleStandardsData

#### ITableAnnotation Interface

- ITableAnnotation::EvaluateCellEquation
- ITableAnnotation::GetCellEquation
- ITableAnnotation::GetCellTextOrientation
- ITableAnnotation::GetColumnType3 (obsoletes ITableAnnotation::GetColumnType2)
- ITableAnnotation::SetCellEquation
- ITableAnnotation::SetCellTextOrientation
- ITableAnnotation::SetColumnType3 (obsoletes ITableAnnotation::SetColumnType2)

#### IView Interface

- IView::InsertHoleTable3 (obsoletes IView::InsertHoleTable2)

#### IView3D Interface

- IView3D::AnnotationViews2 (obsoletes IView3D::AnnotationViews)
- IView3D::Get3DViewAnnotationTextScale

### Obsoleted interfaces, methods, properties, and delegates

#### DAssemblyDocEvents

- DAssemblyDocEvents_AddMatePostNotifyEventHandler (superseded by DAssemblyDocEvents_AddMatePostNotify2EventHandler)

#### DSldWorksEvents

- DSldWorksEvents_ReferencedFilePreNotifyEventHandler (superseded by DSldWorksEvents_ReferencedFilePreNotify2EventHandler)

#### IAssemblyDoc Interface

- IAssemblyDoc::AddMate5 (superseded by IAssemblyDoc::CreateMate)
- IAssemblyDoc::CompConfigProperties5 (superseded by IAssemblyDoc::CompConfigProperties6)
- IAssemblyDoc::EditMate4 (see the Remarks in each standard, advanced, or mechanical mate feature data interface)
- IAssemblyDoc::InsertDerivedPattern (superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature)

#### IBody2 Interface

- IBody2::Copy (superseded by IBody2::Copy2)

#### IComponent2 Interface

- IComponent2::ExcludeFromBOM (superseded by IComponent2::GetExcludeFromBOM2 and IComponent2::SetExcludeFromBOM2)
- IComponent2::GetSuppression (superseded by IComponent2::GetSuppression2)
- IComponent2::SetTransformAndSolve2 (superseded by IComponent2::SetTransformAndSolve3)

#### IDimXpertDimensionOption Interface

- IDimXpertDimensionOption::DimensionPositionOption (superseded by IDimXpertDimensionOption::DimensionPositionOption2)

#### IFeatureManager Interface

The following methods are all superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature:
- IFeatureManager::AddSMNormalCut
- IFeatureManager::AddSMNormalCutType
- IFeatureManager::FeatureAdvancedTableDrivenPattern
- IFeatureManager::FeatureChainPattern
- IFeatureManager::FeatureCircularPattern5
- IFeatureManager::FeatureFillPattern
- IFeatureManager::FeatureLinearPattern5
- IFeatureManager::FeatureLocalCurveDrivenPattern
- IFeatureManager::FeatureLocalSketchDrivenPattern
- IFeatureManager::FeatureSketchDrivenPattern
- IFeatureManager::FinishSMNormalCut
- IFeatureManager::InsertDerivedPattern2
- IFeatureManager::InsertGlobalBoundingBox
- IFeatureManager::InsertGroundPlane
- IFeatureManager::InsertTableDrivenPattern2

#### IModelDoc2 Interface

- IModelDoc2::FeatureCurvePattern (superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature)
- IModelDoc2::InsertDeleteHole (superseded by IFeatureManager::InsertDeleteHoleForSurface)
- IModelDoc2::InsertProjectedSketch2 and IModelDoc2::IInsertProjectedSketch2 (superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature)

#### IPartDoc Interface

- IPartDoc::InsertPart2 (superseded by IPartDoc::InsertPart3)

#### ISketchText Interface

- ISketchText::GetEdges (superseded by ISketchText::GetEdges2)

#### ISMNormalCutFeatureData Interface (superseded by ISMNormalCutFeatureData2 Interface)

#### ITableAnnotation Interface

- ITableAnnotation::GetColumnType2 (superseded by ITableAnnotation::GetColumnType3)
- ITableAnnotation::SetColumnType2 (superseded by ITableAnnotation::SetColumnType3)

#### IView Interface

- IView::InsertHoleTable2 (superseded by IView::InsertHoleTable3)

#### IView3D Interface

- IView3D::AnnotationViews (superseded by IView3D::AnnotationViews2)
