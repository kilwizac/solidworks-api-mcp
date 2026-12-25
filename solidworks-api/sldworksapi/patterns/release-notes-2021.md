---
type: pattern
title: Release Notes 2021
categories: [documents]
---

# Release Notes 2021

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2021.

## Service Pack 3

### New property

#### IComponent2 Interface

- IComponent2::DisplayTitle

## Service Pack 1

### New method

#### IModelDocExtension Interface

- IModelDocExtension::ListExternalFileReferences2 (obsoletes IModelDocExtension::ListExternalFileReferences)

### Obsoleted method

#### IModelDocExtension Interface

- IModelDocExtension::ListExternalFileReferences (superseded by IModelDocExtension::ListExternalFileReferences2)

## Service Pack 0

- New and changed functionality
- New interfaces
- New methods, properties, and delegates
- Obsoleted methods, properties, and delegates

### New and changed functionality

#### SOLIDWORKS Partner Program

- See ISwAddin, ISwPEManager, ISwPEClassFactory, and ISwPEToken.

#### Sheet Metal Features

- Create and modify sheet metal swept flange features, optionally using sheet metal gauge table parameters. See ISweptFlangeFeatureData and ISheetMetalGaugeTableParameters.
- Initialize a sheet metal gusset feature using a smaller set of parameters and extend the feature using its feature data object. See ISMGussetFeatureData.
- Initialize a sheet metal edge flange feature using a smaller set of parameters and extend the feature using its feature data object. See IEdgeFlangeFeatureData.
- Also see IFeatureManager::CreateDefinition, and IFeatureManager::CreateFeature.

#### Other major enhancements

- Vary the dimensions and locations of pattern instances in linear and circular patterns of parts and assemblies. See IInstanceToVaryOptions, ICircularPatternFeatureData::InstancesToVary, ICircularPatternFeatureData::GetInstanceToVaryOptions, ICircularPatternFeatureData::SetInstanceToVaryOptions, ILinearPatternFeatureData::InstancesToVary, ILinearPatternFeatureData::GetInstanceToVaryOptions, ILinearPatternFeatureData::SetInstanceToVaryOptions, ILocalCircularPatternFeatureData::GetModifiedInstance, ILocalCircularPatternFeatureData::GetModifiedInstances, LocalCircularPatternFeatureData::ModifyInstance, ILocalLinearPatternFeatureData::GetModifiedInstance, ILocalLinearPatternFeatureData::GetModifiedInstances, and ILocalLinearPatternFeatureData::ModifyInstance.
- Get or set whether to synchronize the configurations of pattern components with the configuration of the seed component in an assembly component pattern. See IChainPatternFeatureData::ForceUseSeedConfiguration, IDerivedPatternFeatureData::ForceUseSeedConfiguration, ILocalCircularPatternFeatureData::ForceUseSeedConfiguration, ILocalCurvePatternFeatureData::ForceUseSeedConfiguration, ILocalLinearPatternFeatureData::ForceUseSeedConfiguration, ILocalSketchPatternFeatureData::ForceUseSeedConfiguration, and IMirrorComponentFeatureData::ForceUseSeedConfiguration.
- IView::GetDisplayData4 fixes the bug in which IView::GetDisplayData3 prevents information being returned in IDisplayData (e.g., line, arc, polyline, and text counts).
- IView::GetSMBoundaryBoxDisplayData2 fixes a bug in which IView::GetSMBoundaryBoxDisplayData returns nothing.
- Export interference detection results to a *.xlsx or *.csv file. See IInterferenceDetectionMgr::ExportResults.
- Insert chain dimensions in a drawing document. See IModelDocExtension::InsertChainDimensions.
- Set cosmetic thread display quality when setting a drawing view's display mode. See IView::SetDisplayMode4 and IView::GetCThreadQuality.
- Get or set whether to include the dimension prefix, suffix, and tolerance in a dimension note. See INote::IncludeDimPrefixSuffixTolerance.
- For assemblies, perform advanced component selection using Category1 and Category2 criteria and save queries in XML format. See IAdvancedSelectionCriteria::AddItem2 and IAdvancedSelectionCriteria::GetItem2.
- Get all of the unobscured drawing components in a drawing view of an assembly drawing. See IView::GetVisibleDrawingComponents.
- For SOLIDWORKS Connected only:
  - Synchronize system options, file locations, and customizations with those of SOLIDWORKS Desktop. See ISldWorks::DownloadFromMySolidWorksSettings and ISldWorks::UploadToMySolidWorksSettings.
  - Get the type of 3DEXPERIENCE application that owns a given model. See IModelDocExtension::Get3DExperienceModelType.

### New interfaces

#### IInstanceToVaryOptions Interface (obsoletes IFeatureManager::InsertVaryInstanceIncrement and IFeatureManager::InsertVaryInstanceOverride)

- IInstanceToVaryOptions::D1SpacingIncrement
- IInstanceToVaryOptions::D2SpacingIncrement
- IInstanceToVaryOptions::GetD1IncrementDimensions
- IInstanceToVaryOptions::GetD1ModifiedSpacingValue
- IInstanceToVaryOptions::GetD2IncrementDimensions
- IInstanceToVaryOptions::GetD2ModifiedSpacingValue
- IInstanceToVaryOptions::GetModifiedDimensions
- IInstanceToVaryOptions::GetModifiedInstances
- IInstanceToVaryOptions::ModifyD1SpacingValue
- IInstanceToVaryOptions::ModifyD2SpacingValue
- IInstanceToVaryOptions::ModifyDimensions
- IInstanceToVaryOptions::SetD1IncrementDimensions
- IInstanceToVaryOptions::SetD2IncrementDimensions

#### ISheetMetalGaugeTableParameters Interface

- ISheetMetalGaugeTableParameters::GetAvailableGaugeNumbers
- ISheetMetalGaugeTableParameters::GetAvailableRadii
- ISheetMetalGaugeTableParameters::GetCurrentGaugeNumber
- ISheetMetalGaugeTableParameters::GetCurrentRadius
- ISheetMetalGaugeTableParameters::GetGaugeNumberCount
- ISheetMetalGaugeTableParameters::GetGaugeTablePath
- ISheetMetalGaugeTableParameters::GetRadiiCount
- ISheetMetalGaugeTableParameters::GetThickness
- ISheetMetalGaugeTableParameters::OverrideRadius
- ISheetMetalGaugeTableParameters::OverrideThickness
- ISheetMetalGaugeTableParameters::Process
- ISheetMetalGaugeTableParameters::ReverseDirection
- ISheetMetalGaugeTableParameters::SetCurrentGaugeNumber
- ISheetMetalGaugeTableParameters::SetGaugeTablePath
- ISheetMetalGaugeTableParameters::SetRadius
- ISheetMetalGaugeTableParameters::SetThickness

#### ISweptFlangeFeatureData Interface

- ISweptFlangeFeatureData::AccessSelections
- ISweptFlangeFeatureData::BendRadius
- ISweptFlangeFeatureData::CylindricalOrConicalEdge
- ISweptFlangeFeatureData::EndOffset
- ISweptFlangeFeatureData::FlangePosition
- ISweptFlangeFeatureData::FlattenAlongPath
- ISweptFlangeFeatureData::GetCustomBendAllowance
- ISweptFlangeFeatureData::GetErrorCodes
- ISweptFlangeFeatureData::GetGaugeTableParameters
- ISweptFlangeFeatureData::GetPathType
- ISweptFlangeFeatureData::MaterialInside
- ISweptFlangeFeatureData::OverrideDefaultSheetMetalParameters
- ISweptFlangeFeatureData::Path
- ISweptFlangeFeatureData::Profile
- ISweptFlangeFeatureData::ReleaseSelectionAccess
- ISweptFlangeFeatureData::ReliefDepth
- ISweptFlangeFeatureData::ReliefRatio
- ISweptFlangeFeatureData::ReliefType
- ISweptFlangeFeatureData::ReliefWidth
- ISweptFlangeFeatureData::ReverseDirection
- ISweptFlangeFeatureData::SetCustomBendAllowance
- ISweptFlangeFeatureData::SetGaugeTableParameters
- ISweptFlangeFeatureData::StartOffset
- ISweptFlangeFeatureData::Thickness
- ISweptFlangeFeatureData::TrimSideBends
- ISweptFlangeFeatureData::UseDefaultBendAllowance
- ISweptFlangeFeatureData::UseDefaultBendRelief
- ISweptFlangeFeatureData::UseDefaultRadius
- ISweptFlangeFeatureData::UseGaugeTable
- ISweptFlangeFeatureData::UseMaterialSheetMetalParameters
- ISweptFlangeFeatureData::UseReliefRatio

#### ISwPEClassFactory Interface

- ISwPEClassFactory::SetPartnerKey

#### ISwPEManager Interface

- ISwPEManager::IdentifyToSW

#### ISwPEToken Interface

### New methods and properties

#### IAdvancedSelectionCriteria Interface

- IAdvancedSelectionCriteria::AddItem2 (obsoletes IAdvancedSelectionCriteria::AddItem)
- IAdvancedSelectionCriteria::GetItem2 (obsoletes IAdvancedSelectionCriteria::GetItem)

#### IChainPatternFeatureData Interface

- IChainPatternFeatureData::ForceUseSeedConfiguration

#### ICircularPatternFeatureData Interface

- ICircularPatternFeatureData::GetInstanceToVaryOptions
- ICircularPatternFeatureData::InstancesToVary
- ICircularPatternFeatureData::SetInstanceToVaryOptions

#### IDerivedPatternFeatureData Interface

- IDerivedPatternFeatureData::ForceUseSeedConfiguration

#### IEdgeFlangeFeatureData Interface

- IEdgeFlangeFeatureData::AngleReference
- IEdgeFlangeFeatureData::LockAngle
- IEdgeFlangeFeatureData::NormalToFlangePlane
- IEdgeFlangeFeatureData::PerpendicularToFace

#### IInterferenceDetectionMgr Interface

- IInterferenceDetectionMgr::ExportReportToExcel

#### ILinearPatternFeatureData Interface

- ILinearPatternFeatureData::GetInstanceToVaryOptions
- ILinearPatternFeatureData::InstancesToVary
- ILinearPatternFeatureData::SetInstanceToVaryOptions

#### ILocalCircularPatternFeatureData Interface

- ILocalCircularPatternFeatureData::ForceUseSeedConfiguration
- ILocalCircularPatternFeatureData::GetModifiedInstance
- ILocalCircularPatternFeatureData::GetModifiedInstances
- ILocalCircularPatternFeatureData::ModifyInstance

#### ILocalCurvePatternFeatureData Interface

- ILocalCurvePatternFeatureData::ForceUseSeedConfiguration

#### ILocalLinearPatternFeatureData Interface

- ILocalLinearPatternFeatureData::ForceUseSeedConfiguration
- ILocalLinearPatternFeatureData::GetModifiedInstance
- ILocalLinearPatternFeatureData::GetModifiedInstances
- ILocalLinearPatternFeatureData::ModifyInstance

#### ILocalSketchPatternFeatureData Interface

- ILocalSketchPatternFeatureData::ForceUseSeedConfiguration

#### IMirrorComponentFeatureData Interface

- IMirrorComponentFeatureData::ForceUseSeedConfiguration

#### IModelDocExtension Interface

- IModelDocExtension::Get3DExperienceModelType
- IModelDocExtension::InsertChainDimensions (obsoletes IDrawingDoc::InsertChainDim)

#### INote Interface

- INote::IncludeDimPrefixSuffixTolerance

#### ISldWorks Interface

- ISldWorks::DownloadFromMySolidWorksSettings
- ISldWorks::UploadToMySolidWorksSettings

#### IView Interface

- IView::DisableAutoUpdate
- IView::GetDisplayData4 (obsoletes IView::GetDisplayData3)
- IView::GetSMBoundaryBoxDisplayData2 (obsoletes IView::GetSMBoundaryBoxDisplayData)
- IView::GetVisibleDrawingComponents
- IView::SetDisplayMode4 (obsoletes IView::SetDisplayMode3)

### Obsoleted methods

#### IAdvancedSelectionCriteria Interface

- IAdvancedSelectionCriteria::AddItem (superseded by IAdvancedSelectionCriteria::AddItem2)
- IAdvancedSelectionCriteria::GetItem (superseded by IAdvancedSelectionCriteria::GetItem2)

#### IDrawingDoc Interface

- IDrawingDoc::InsertChainDim (superseded by IModelDocExtension::InsertChainDimensions)

#### IFeatureManager Interface

- IFeatureManager::InsertSheetMetalEdgeFlange2 and IFeatureManager::IInsertSheetMetalEdgeFlange2 (superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature)
- IFeatureManager::InsertSheetMetalGussetFeature3 (superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature)
- IFeatureManager::InsertVaryInstanceIncrement and IFeatureManager::InsertVaryInstanceOverride (superseded by IInstanceToVaryOptions and InstancesToVary property of ICircularPatternFeatureData and ILinearPatternFeatureData)

#### IView Interface

- IView::GetDisplayData3 (superseded by IView::GetDisplayData4)
- IView::GetSMBoundaryBoxDisplayData (superseded by IView::GetSMBoundaryBoxDisplayData2)
- IView::SetDisplayMode3 (superseded by IView::SetDisplayMode4)

## See Also

- SOLIDWORKS Partner Program
- SOLIDWORKS Design Augmented
