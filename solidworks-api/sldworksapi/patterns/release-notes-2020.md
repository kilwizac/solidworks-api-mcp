---
type: pattern
title: Release Notes 2020
categories: [documents]
---

# Release Notes 2020

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2020.

## Service Pack 5

### New property

- IView::DisableAutoUpdate

## Service Pack 4

### New property and events

- DAssemblyDocEvents_RenameDisplayTitleNotifyEventHandler
- DDrawingDocEvents_RenameDisplayTitleNotifyEventHandler
- DPartDocEvents_RenameDisplayTitleNotifyEventHandler
- IModelDocExtension::DisplayTitle

## Service Pack 3.1

### New and changed functionality

#### Support for opening and saving documents with SOLIDWORKS Connected

Provides the ability to:
- Get the type of SOLIDWORKS that is running, SOLIDWORKS Desktiop or SOLIDWORKS Connected. See ISldWorks::ApplicationType.
- Get the ID of an open 3DEXPERIENCE document. See IModelDocExtension::GetPLMID.
- Open a document with SOLIDWORKS Connected. See IPLMObjectSpecification and IDocumentSpecification::PLMObjectSpecification.
- Save a document with SOLIDWORKS Connected. See ISaveTo3DExperienceOptions, ISldWorks::GetSaveTo3DExperienceOptions, and IModelDocExtension::SaveTo3DExperience.
- Get how a configuration is viewed in SOLIDWORKS Connected. See IConfiguration::Get3DExperienceType.
- Get the Physical Product represented by a configuration in SOLIDWORKS Connected. See IConfiguration::GetRepresentationParent.

### New interfaces

#### IPLMObjectSpecification Interface

- IPLMObjectSpecification::PLMID

#### ISaveTo3DExperienceOptions Interface

- ISaveTo3DExperienceOptions::FileName
- ISaveTo3DExperienceOptions::SetRevisionComments

### New methods and properties

#### IConfiguration Interface

- IConfiguration::Get3DExperienceType
- IConfiguration::GetRepresentationParent

#### IDocumentSpecification Interface

- IDocumentSpecification::PLMObjectSpecification

#### IModelDocExtension Interface

- IModelDocExtension::GetPLMID
- IModelDocExtension::SaveTo3DExperience

#### ISldWorks Interface

- ISldWorks::ApplicationType
- ISldWorks::GetSaveTo3DExperienceOptions

## Service Pack 2

### New and changed functionality

#### Support for Advanced Save As Options

Provides the ability to:
- Specify advanced options when saving a part, assembly, or drawing. See IModelDocExtension::SaveAs3, IModelDocExtension::GetAdvancedSaveAsOptions, and IAdvancedSaveAsOptions.
- Specify prefix and/or suffix for all referenced components. See IAdvancedSaveAsOptions::SetPrefixSuffixToAll.
- Get reference component names and paths and modify them. See IAdvancedSaveAsOptions::GetItemsNameAndPath and IAdvancedSaveAsOptions::ModifyItemsNameAndPath.
- Specify options only when saving an assembly to a part. See IAdvancedSaveAsOptions::GeometryToSave, IAdvancedSaveAsOptions::PreserveGeometryReferences, and IAdvancedSaveAsOptions::OverrideDefaults.
- Save a subset of assembly configurations to a new assembly. See IAdvancedSaveAsOptions::ConfigurationsToSave.

### New interface

#### IAdvancedSaveAsOptions Interface

- IAdvancedSaveAsOptions::ConfigurationsToSave
- IAdvancedSaveAsOptions::Description
- IAdvancedSaveAsOptions::GeometryToSave
- IAdvancedSaveAsOptions::GetItemsNameAndPath
- IAdvancedSaveAsOptions::ModifyItemsNameAndPath
- IAdvancedSaveAsOptions::OverrideDefaults
- IAdvancedSaveAsOptions::PreserveGeometryReferences
- IAdvancedSaveAsOptions::SaveAllAsCopy
- IAdvancedSaveAsOptions::SetPrefixSuffixToAll

### New methods

#### IModelDocExtension Interface

- IModelDocExtension::GetAdvancedSaveAsOptions
- IModelDocExtension::SaveAs3 (obsoletes IModelDocExtension::SaveAs2)

### Obsoleted method

#### IModelDocExtension Interface

- IModelDocExtension::SaveAs2 (superseded by IModelDocExtension::SaveAs3)

## Service Pack 0

- New and changed functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted methods, properties, and delegates

### New and changed functionality

### New 3D Interconnect API

- Provides the ability to:
  - Import a third-party native part or assembly into a new SOLIDWORKS document. See ISldWorks::LoadFile4.
  - Import a third-party native part into an existing SOLIDWORKS part. See IPartDoc::InsertImportedFeature.
  - Import a third-party native assembly into an existing SOLIDWORKS assembly. See IAssemblyDoc::InsertImportedComponent.
  - Determine whether a feature is a 3D Interconnect feature. See IFeature::Is3DInterconnectFeature.
  - Edit a 3D Interconnect part or assembly. See IImport3DInterconnectData, IFeature::GetImportedFeatureParameters, and IFeature::SetImportedFeatureParameters.
  - Determine whether an update is available for a 3D Interconnect part or assembly. See IFeature::Is3DInterconnectUpdateAvailable.
  - Update 3D Interconnect parts or assemblies. See IFeature::Update3DInterconnectModel.
  - Break the link between the imported part/assembly file and the original part/assembly file. See IFeature::BreakLink.
  - Handle 3D Interconnect events. See DSldWorksEvents_Begin3DInterconnectTranslationNotifyEventHandler and DSldWorksEvents_End3DInterconnectTranslationNotifyEventHandler.
- The following third-party CAD formats and versions are supported:
  - ACIS: .sat, .sab, .asat, .asab for r1 - 2018 1.0
  - Autodesk® Inventor: .ipt for V6-V2018, .iam for V11 - V2018
  - CATIA® V5: .CATPart, .CATProduct for V5R8 - V5-6R2017
  - IGES: .igs, .iges for up to 5.3
  - JT: .jt for JT 8.x, 9.x, and 10.x
  - PTC®: .prt, .prt.*, .asm.* for Pro/ENGINEER® 16 - Creo 4.0
  - Solid Edge®: .par, .asm, .psm for V18 - ST10
  - STEP: .stp, .step for AP203, AP214, AP242
  - NX™ software: .prt for UG 11 - NX 11

### New Slicing API

- Allows you to slice a model into 2D sketch sections that are at the intersection of the model geometry and specified reference planes.
- See ISlicingData, IFeatureManager::GetSlicingData, and IFeatureManager::InsertSlicing.

### New Cut List Sorting API

- Allows you to sort a body folder cut list.
- See ICutListSortOptions, IBodyFolder::GetCutListSortOptions, and IBodyFolder::SortCutList.

### New Multibody Part Explode View API

- Allows you to create an explode view of a multibody part.
- See IPartExplodeStep, IConfiguration::AddPartExplodeStep, IConfiguration::GetCurrentPartExplodeViewName, IConfiguration::GetNumberOfPartExplodeSteps, IConfiguration::GetPartExplodeStep, IPartDoc::CreateExplodedView, IPartDoc::GetExplodedViewConfigurationName, IPartDoc::GetExplodedViewCount, IPartDoc::GetExplodedViewNames, and IPartDoc::ShowExploded.

#### Complete Redesign of the Mass Property API

- Accurately calculates the default and overridden mass properties of selected components/bodies in a model. The new API gets all mass properties displayed in the Mass Properties dialog, allows you to set a few mass properties, and allows you to override mass properties.
- See IMassProperty2, IMassPropertyOverrideOptions, and IModelDocExtension::CreateMassProperty2.

#### Complete Redesign of the Simple Fillet/Chamfer Feature API

- Allows you to initialize a fillet or chamfer feature using a smaller set of parameters and extend the feature using a feature data object.
- IFeatureManager::CreateDefinition, IFeatureManager::CreateFeature, IPartialEdgeFilletData, and ISimpleFilletFeatureData2::Initialize nowsupersede IFeatureManager::FeatureFillet3 for creation of:
  - Constant radius fillets
  - Offset face chamfers
  - Face fillets
  - Face-face chamfers
  - Full round fillets
  - Partial fillets/chamfers (also see ISimpleFilletFeatureData2::EnablePartialEdgeParameters, ISimpleFilletFeatureData2::GetPartialEdgeFilletData, and ISimpleFilletFeatureData2::SetPartialEdgeFilletData)

#### Complete Redesign of the Mirror Components API

- Allows you to initialize a mirror component feature using a smaller set of parameters and extend the feature using a feature data object.
- IFeatureManager::CreateDefinition, IFeatureManager::CreateFeature, and IMirrorComponentFeatureData nowsupersede IAssemblyDoc::MirrorComponents3.

#### Other major enhancements

- Find missing references in a fillet/chamfer and reassign them to new edges. See ISimpleFilletFeatureData2::RepairMissingReferences.
- Get or set whether to convert width polylines to solid fill hatches when importing to the part sketch. See IImportDxfDwgData::IgnorePolylineWidth.
- Specify whether to append a new selection list to a previously suspended selection list before resuming. See ISelectionMgr::ResumeSelectionList2.
- Get or set whether a sketch is editable. See ISketch::IsSketchEditable and ISketch::SetSketchEditable.
- Get or set more properties for ICircularPatternFeatureData, ICurveDrivenPatternFeatureData, IDerivedPartFeatureData, ILinearPatternFeatureData, ILocalCircularPatternFeatureData, ILocalCurvePatternFeatureData, ILocalLinearPatternFeatureData, and ISketchPatternFeatureData. See New methods, properties, and delegates.
- Get or set face hatch type and scope. See IFaceHatch::HatchType and IFaceHatch::HatchScope.
- Create a new FeatureManager design tree view containing a specified ActiveX control with a tab that displays a specified scaleable icon. See IModelViewManager::CreateFeatureMgrControl4.
- Specify whether an Advanced Hole's depth is up to the drill point tip or the shoulder of the hole's full diameter. See IFeatureManager::AdvancedHole2.
- Add face IDs to newly created faces when getting the edges that result from the intersection of two bodies. See IBody2::GetIntersectionEdges2.
- Support for detailing mode in drawings. See IDrawingDoc::IsDetailingMode and IDocumentSpecification::DetailingMode.

### New interfaces

#### ICutListSortOptions Interface

- ICutListSortOptions::CollectIdenticalBodies
- ICutListSortOptions::GetFacesOrFeaturesToExclude
- ICutListSortOptions::SetFacesOrFeaturesToExclude

#### IImport3DInterconnectData Interface

- IImport3DInterconnectData::Axes
- IImport3DInterconnectData::CustomProperties
- IImport3DInterconnectData::GetAuthoringInfo
- IImport3DInterconnectData::GetReferencedFileName
- IImport3DInterconnectData::IgnoreHiddenEntities
- IImport3DInterconnectData::Material
- IImport3DInterconnectData::Planes
- IImport3DInterconnectData::SetReferencedFileName
- IImport3DInterconnectData::SketchesAndCurves
- IImport3DInterconnectData::SolidBodies
- IImport3DInterconnectData::SurfaceBodies

#### IMassProperty2 Interface (obsoletes IMassProperty Interface and IModelDocExtension::GetMassProperties2)

- IMassProperty2::AccuracyLevel
- IMassProperty2::CenterOfMass
- IMassProperty2::Density
- IMassProperty2::GetMomentOfInertia
- IMassProperty2::GetOverrideOptions
- IMassProperty2::IncludeHiddenBodiesOrComponents
- IMassProperty2::Mass
- IMassProperty2::PrincipalAxesOfInertia
- IMassProperty2::PrincipalMomentsOfInertia
- IMassProperty2::Recalculate
- IMassProperty2::SelectedItems
- IMassProperty2::SetCoordinateSystem
- IMassProperty2::SetOverrideOptions
- IMassProperty2::ShowWeldBeadMass
- IMassProperty2::SurfaceArea
- IMassProperty2::UseSystemUnits
- IMassProperty2::Volume
- IMassProperty2::WeldBeadMass

#### IMassPropertyOverrideOptions Interface

- IMassPropertyOverrideOptions::GetOverrideCenterOfMassValue
- IMassPropertyOverrideOptions::GetOverrideMassValue
- IMassPropertyOverrideOptions::GetOverrideMomentsOfInertiaValue
- IMassPropertyOverrideOptions::GetOverridePrincipalAxesOrientation
- IMassPropertyOverrideOptions::GetOverridePrincipalMomentsOfInertia
- IMassPropertyOverrideOptions::OverrideCenterOfMass
- IMassPropertyOverrideOptions::OverrideMass
- IMassPropertyOverrideOptions::OverrideMomentsOfInertia
- IMassPropertyOverrideOptions::SetOverrideCenterOfMassValue
- IMassPropertyOverrideOptions::SetOverrideMassValue
- IMassPropertyOverrideOptions::SetOverrideMomentsOfInertiaValue
- IMassPropertyOverrideOptions::SetOverridePrincipalAxesOrientation
- IMassPropertyOverrideOptions::SetOverridePrincipalMomentsOfInertia

#### IMirrorComponentFeatureData Interface (obsoletes IAssemblyDoc::MirrorComponents3)

- IMirrorComponentFeatureData::AccessSelections
- IMirrorComponentFeatureData::AlignmentReferences
- IMirrorComponentFeatureData::BreakLinksToOriginalPart
- IMirrorComponentFeatureData::ComponentOrientationsAlignToComponentOrigin
- IMirrorComponentFeatureData::ComponentOrientationsAlignToSelection
- IMirrorComponentFeatureData::ComponentsToInstanceAlignToComponentOrigin
- IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection
- IMirrorComponentFeatureData::CreateDerivedConfigurations
- IMirrorComponentFeatureData::DimXpertScheme
- IMirrorComponentFeatureData::FlipDirections
- IMirrorComponentFeatureData::MirrorComponentsFolderLocation
- IMirrorComponentFeatureData::MirroredComponentFilenames
- IMirrorComponentFeatureData::MirrorPlane
- IMirrorComponentFeatureData::MirrorTransferOptions
- IMirrorComponentFeatureData::MirrorType
- IMirrorComponentFeatureData::NameModifier
- IMirrorComponentFeatureData::NameModifierType
- IMirrorComponentFeatureData::OppositeHandComponents
- IMirrorComponentFeatureData::PlaceFilesInOneFolder
- IMirrorComponentFeatureData::PreserveZAxis
- IMirrorComponentFeatureData::PropagateFromOriginalPart
- IMirrorComponentFeatureData::ReleaseSelectionAccess
- IMirrorComponentFeatureData::ReplaceFileLocations
- IMirrorComponentFeatureData::SyncFlexibleSubAssemblies

#### IPartExplodeStep Interface

- IPartExplodeStep::AutoSpaceBodiesOnDrag
- IPartExplodeStep::ExplodeDistance
- IPartExplodeStep::GetBodies
- IPartExplodeStep::GetExplodeDirection
- IPartExplodeStep::Name
- IPartExplodeStep::ReverseTranslationDirection
- IPartExplodeStep::SetBodies
- IPartExplodeStep::SetExplodeDirection

#### IPartialEdgeFilletData Interface

- IPartialEdgeFilletData::AlongEdgeDirection
- IPartialEdgeFilletData::DistanceOffsetEnd
- IPartialEdgeFilletData::DistanceOffsetStart
- IPartialEdgeFilletData::EndCondition
- IPartialEdgeFilletData::PercentOffsetEnd
- IPartialEdgeFilletData::PercentOffsetStart
- IPartialEdgeFilletData::ReferenceOffsetEnd
- IPartialEdgeFilletData::ReferenceOffsetEndType
- IPartialEdgeFilletData::ReferenceOffsetStart
- IPartialEdgeFilletData::ReferenceOffsetStartType
- IPartialEdgeFilletData::SetPartialFilletParameters
- IPartialEdgeFilletData::StartCondition

#### ISlicingData Interface

- ISlicingData::AddSlicingPlanesAndSketchesToFolder
- ISlicingData::GetBoundingBoxDirection1
- ISlicingData::GetBoundingBoxDirection2
- ISlicingData::GetBoundingBoxDirection3
- ISlicingData::GetBoundingBoxDirection4
- ISlicingData::NumberOfPlanes
- ISlicingData::Offset
- ISlicingData::PlaneReferences
- ISlicingData::ReverseDirection
- ISlicingData::SetBoundingBoxDirection1
- ISlicingData::SetBoundingBoxDirection2
- ISlicingData::SetBoundingBoxDirection3
- ISlicingData::SetBoundingBoxDirection4
- ISlicingData::SlicesToGenerate

### New methods, properties, and delegates

#### DAssemblyDocEvents

- DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler (obsoletes DAssemblyDocEvents_ComponentStateChangeNotify2EventHandler)

#### DSldWorksEvents

- DSldWorksEvents_Begin3DInterconnectTranslationNotifyEventHandler
- DSldWorksEvents_End3DInterconnectTranslationNotifyEventHandler

#### IAssemblyDoc Interface

- IAssemblyDoc::InsertImportedComponent

#### IBody2 Interface

- IBody2::GetIntersectionEdges2 (obsoletes IBody2::GetIntersectionEdges and IBody2::IGetIntersectionEdges)

#### IBodyFolder Interface

- IBodyFolder::GetCutListSortOptions
- IBodyFolder::SortCutList

#### ICircularPatternFeatureData Interface

- ICircularPatternFeatureData::AutoSelect
- ICircularPatternFeatureData::FeatureScope
- ICircularPatternFeatureData::FeatureScopeBodies
- ICircularPatternFeatureData::SetFeatureScope

#### IConfiguration Interface

- IConfiguration::AddPartExplodeStep
- IConfiguration::GetCurrentPartExplodeViewName
- IConfiguration::GetNumberOfPartExplodeSteps
- IConfiguration::GetPartExplodeStep

#### ICurveDrivenPatternFeatureData Interface

- ICurveDrivenPatternFeatureData::AutoSelect
- ICurveDrivenPatternFeatureData::D1FaceNormal
- ICurveDrivenPatternFeatureData::FeatureScope
- ICurveDrivenPatternFeatureData::FeatureScopeBodies
- ICurveDrivenPatternFeatureData::SetFeatureScope

#### IDerivedPartFeatureData Interface

- IDerivedPartFeatureData::ImportCoordinateSystems
- IDerivedPartFeatureData::ImportCustomProperties
- IDerivedPartFeatureData::ImportCutListProperties
- IDerivedPartFeatureData::ImportHoleWizardData
- IDerivedPartFeatureData::ImportMaterial
- IDerivedPartFeatureData::ImportModelDimensions
- IDerivedPartFeatureData::ImportSheetMetalInformation
- IDerivedPartFeatureData::ImportSolidBodies
- IDerivedPartFeatureData::PartConfiguration

#### IDocumentSpecification Interface

- IDocumentSpecification::DetailingMode

#### IDrawingDoc Interface

- IDrawingDoc::IsDetailingMode

#### IFaceHatch Interface

- IFaceHatch::HatchScope
- IFaceHatch::HatchType

#### IFeature Interface

- IFeature::BreakLink
- IFeature::GetImportedFeatureParameters
- IFeature::Is3DInterconnectFeature
- IFeature::Is3DInterconnectUpdateAvailable
- IFeature::SetImportedFeatureParameters
- IFeature::Update3DInterconnectModel

#### IFeatureManager Interface

- IFeatureManager::AdvancedHole2 (obsoletes IFeatureManager::AdvancedHole)
- IFeatureManager::GetSlicingData
- IFeatureManager::InsertSlicing

#### IImportDxfDwgData Interface

- IImportDxfDwgData::IgnorePolylineWidth

#### ILinearPatternFeatureData Interface

- ILinearPatternFeatureData::AutoSelect
- ILinearPatternFeatureData::FeatureScope
- ILinearPatternFeatureData::FeatureScopeBodies
- ILinearPatternFeatureData::SetFeatureScope

#### ILocalCircularPatternFeatureData Interface

- ILocalCircularPatternFeatureData::Direction2
- ILocalCircularPatternFeatureData::EqualSpacing2
- ILocalCircularPatternFeatureData::Spacing2
- ILocalCircularPatternFeatureData::Symmetric
- ILocalCircularPatternFeatureData::TotalInstances2

#### ILocalCurvePatternFeatureData Interface

- ILocalCurvePatternFeatureData::D1FaceNormal

#### ILocalLinearPatternFeatureData Interface

- ILocalLinearPatternFeatureData::AlignToSeed
- ILocalLinearPatternFeatureData::D1EndCondition
- ILocalLinearPatternFeatureData::D1EndReference
- ILocalLinearPatternFeatureData::D1EndReferenceType
- ILocalLinearPatternFeatureData::D1EndRefOffset
- ILocalLinearPatternFeatureData::D1EndRefReverseOffset
- ILocalLinearPatternFeatureData::D1EndSeedReference
- ILocalLinearPatternFeatureData::D1EndSeedReferenceType
- ILocalLinearPatternFeatureData::D1EndUseSeedReference
- ILocalLinearPatternFeatureData::D1EndUseSpacing
- ILocalLinearPatternFeatureData::D2EndCondition
- ILocalLinearPatternFeatureData::D2EndReference
- ILocalLinearPatternFeatureData::D2EndReferenceType
- ILocalLinearPatternFeatureData::D2EndRefOffset
- ILocalLinearPatternFeatureData::D2EndRefReverseOffset
- ILocalLinearPatternFeatureData::D2EndSeedReference
- ILocalLinearPatternFeatureData::D2EndSeedReferenceType
- ILocalLinearPatternFeatureData::D2EndUseSeedReference
- ILocalLinearPatternFeatureData::D2EndUseSpacing
- ILocalLinearPatternFeatureData::FixedAxisOfRotation
- ILocalLinearPatternFeatureData::ReverseAxisOfRotation
- ILocalLinearPatternFeatureData::RotateInstances
- ILocalLinearPatternFeatureData::RotationAngle
- ILocalLinearPatternFeatureData::RotationAxis
- ILocalLinearPatternFeatureData::SeedAlignmentReferencePoint

#### IModelDocExtension Interface

- IModelDocExtension::CreateMassProperty2 (obsoletes IModelDocExtension::CreateMassProperty)

#### IModelViewManager Interface

- IModelViewManager::CreateFeatureMgrControl4 (obsoletes IModelViewManager::CreateFeatureMgrControl3)

#### IPartDoc Interface

- IPartDoc::CreateExplodedView
- IPartDoc::GetExplodedViewConfigurationName
- IPartDoc::GetExplodedViewCount
- IPartDoc::GetExplodedViewNames
- IPartDoc::InsertImportedFeature
- IPartDoc::ShowExploded

#### ISelectionMgr Interface

- ISelectionMgr::ResumeSelectionList2 (obsoletes ISelectionMgr::ResumeSelectionList)

#### ISimpleFilletFeatureData2 Interface

- ISimpleFilletFeatureData2::EnablePartialEdgeParameters
- ISimpleFilletFeatureData2::GetPartialEdgeFilletData
- ISimpleFilletFeatureData2::Initialize
- ISimpleFilletFeatureData2::RepairMissingReferences
- ISimpleFilletFeatureData2::SetPartialEdgeFilletData

#### ISketch Interface

- ISketch::IsSketchEditable
- ISketch::SetSektchEditable

#### ISketchPatternFeatureData Interface

- ISketchPatternFeatureData::AutoSelect
- ISketchPatternFeatureData::FeatureScope
- ISketchPatternFeatureData::FeatureScopeBodies
- ISketchPatternFeatureData::SetFeatureScope

### Obsoleted interfaces, methods, properties, and delegates

#### DAssemblyDocEvents

- DAssemblyDocEvents_ComponentStateChangeNotify2EventHandler (superseded by DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler)

#### IAssemblyDoc Interface

- IAssemblyDoc::MirrorComponents3 (superseded by IFeatureManager::CreateDefinition, IFeatureManager::CreateFeature, and IMirrorComponentFeatureData)

#### IBody2 Interface

- IBody2::GetIntersectionEdges and IBody2::IGetIntersectionEdges (superseded by IBody2::GetIntersectionEdges2)

#### IFeatureManager Interface

- IFeatureManager::AdvancedHole (superseded by IFeatureManager::AdvancedHole2)

#### IMassProperty Interface (superseded by IMassProperty2 Interface)

#### IModelDocExtension Interface

- IModelDocExtension::CreateMassProperty (superseded by IModelDocExtension::CreateMassProperty2)
- IModelDocExtension::GetMassProperties2 (superseded by IMassProperty2 interface)

#### IModelViewManager Interface

- IModelViewManager::CreateFeatureMgrControl3 (superseded by IModelViewManager::CreateFeatureMgrControl4)

#### ISelectionMgr Interface

- ISelectionMgr::ResumeSelectionList (superseded by ISelectionMgr::ResumeSelectionList2)

## See Also

- SOLIDWORKS Design Augmented
