---
type: pattern
title: Release Notes 2025
categories: [documents]
---

# Release Notes 2025

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2025.

## Service Pack 3

### New interface

#### IMDBSTEP242Data Interface

- IMDBSTEP242Data::CustomPropertiesToPublish
- IMDBSTEP242Data::ExportFaceEdgeProperties
- IMDBSTEP242Data::PublishFileName
- IMDBSTEP242Data::PublishWithAllCustomProperties
- IMDBSTEP242Data::SplitPeriodicFaces
- IMDBSTEP242Data::STEP242Edition

### New properties and methods

#### IConvertSolidFeatureData Interface

- IConvertSolidFeatureData::GaugeBendRadius
- IConvertSolidFeatureData::GaugeTableFile
- IConvertSolidFeatureData::GaugeThickness
- IConvertSolidFeatureData::OverrideBendRadius
- IConvertSolidFeatureData::OverrideDefaultBendAllowanceParameters
- IConvertSolidFeatureData::OverrideSheetThickness
- IConvertSolidFeatureData::SheetMetalProcess

#### ICustomBendAllowance Interface

- ICustomBendAllowance::BendCalculationTableFile

#### IMDB3DPdfData Interface

- IMDB3DPdfData::STEP242Edition

#### IModelDocExtension Interface

- IModelDocExtension::GetMBDSTEP242Data
- IModelDocExtension::PublishSTEP242File2 (obsoletes IModelDocExtension::PublishSTEP242File)

#### ISFSymbol Interface

- ISFSymbol::ProfileAngle
- ISFSymbol::ProfileDirection

## Service Pack 2

### New interfaces

#### IConvertSolidFeatureData Interface (obsoletes IFeatureManager::InsertConvertToSheetMetal2)

- IConvertSolidFeatureData::AccessSelections
- IConvertSolidFeatureData::BendEdges
- IConvertSolidFeatureData::BendRadius
- IConvertSolidFeatureData::CornerDefaults
- IConvertSolidFeatureData::GetBendEdgesCount
- IConvertSolidFeatureData::GetCustomBendAllowance
- IConvertSolidFeatureData::GetFixedFace
- IConvertSolidFeatureData::Initialize
- IConvertSolidFeatureData::KeepBody
- IConvertSolidFeatureData::OverrideDefaultAutoReliefParameters
- IConvertSolidFeatureData::OverrideDefaultSheetMetalParameters
- IConvertSolidFeatureData::ReleaseSelectionAccess
- IConvertSolidFeatureData::ReliefRatio
- IConvertSolidFeatureData::ReliefType
- IConvertSolidFeatureData::ReverseThickness
- IConvertSolidFeatureData::RipGap
- IConvertSolidFeatureData::RipOverlapRatio
- IConvertSolidFeatureData::RipSketches
- IConvertSolidFeatureData::SheetThickness
- IConvertSolidFeatureData::SetFixedFace

#### ILibraryFormToolFeatureData Interface (obsoletes IFeatureManager::InsertFormToolFeature)

- ILibraryFormToolFeatureData::AccessSelections
- ILibraryFormToolFeatureData::FormToolConfiguration
- ILibraryFormToolFeatureData::FormToolPath
- ILibraryFormToolFeatureData::GetPunchID
- ILibraryFormToolFeatureData::LinkToFormTool
- ILibraryFormToolFeatureData::OverrideDocumentSettings
- ILibraryFormToolFeatureData::OverrideSettings
- ILibraryFormToolFeatureData::PickPoint
- ILibraryFormToolFeatureData::PlacementFace
- ILibraryFormToolFeatureData::ReleaseSelectionAccess
- ILibraryFormToolFeatureData::RotationAngle
- ILibraryFormToolFeatureData::SetPlacementFace
- ILibraryFormToolFeatureData::ShowCenter
- ILibraryFormToolFeatureData::ShowProfile
- ILibraryFormToolFeatureData::ShowPunch

### New and updated methods

#### IFeatureManager Interface

- IFeatureManager::CreateDefinition (updated with support for IConvertSolidFeatureData and ILibraryForToolFeatureData)
- IFeatureManager::CreateFeature (updated with support for IConvertSolidFeatureData and ILibraryForToolFeatureData)
- IFeatureManager::CutListFolderLocation

#### IModelDocExtension Interface

- IModelDocExtension::GetAnnotationsByType
- IModelDocExtension::ReorderFeature2 (obsoletes IModelDocExtension::ReorderFeature)

#### ITaskpaneView Interface

- ITaskpaneView::GetTaskpaneViewWndx64 (obsoletes ITaskpaneView::GetTaskPaneViewWnd)

#### IView Interface

- IView::GetAnnotationsByType

## Service Pack 1

### New interface

#### ICoordinateSystemElement Interface

- ICoordinateSystemElement::GetCoordinateSystem
- ICoordinateSystemElement::GetElementType

### New delegate and methods

#### DSldWorksEvents Handlers

- DSldWorksEvents_On3DExperienceStateChangeNotifyEventHandler

#### IAssemblyDoc Interface

- IAssemblyDoc::AutoMateRepair

#### IBomFeature Interface

- IBomFeature::GetLinkToDisplayState
- IBomFeature::SetLinkToDisplayState

#### IFace2 Interface

- IFace2::HasTextureCoordinates

#### IPackAndGo Interface

- IPackAndGo::FolderStructureOption
- IPackAndGo::SetSaveToName2 (obsoletes IPackAndGo::SetSaveToName)

#### ISelectionMgr Interface

- ISelectionMgr::GetSelectedCoordSysElement
- ISelectionMgr::IsCoordSysElementSelected

#### IView Interface

- IView::GetFirstCenterMark2 (obsoletes IView::GetFirstCenterMark)
- IView::GetFirstDisplayDimension6 (obsoletes IView::GetFirstDisplayDimension5)
- IView::GetFirstMultiJogLeader2 (obsoletes IView::GetFirstMultiJogLeader)
- IView::GetFirstNote2 (obsoletes IView::GetFirstNote)
- IView::GetFirstRevisionCloud2 (obsoletes IView::GetFirstRevisionCloud)
- IView::GetFirstTableAnnotation2 (obsoletes IView::GetFirstTableAnnotation)

#### IWizardHoleFeatureData2 Interface

- IWizardHoleFeatureData2::UnderHeadCounterSink
- IWizardHoleFeatureData2::UnderHeadCounterSinkAngle
- IWizardHoleFeatureData2::UnderHeadCounterSinkDiameter

## Service Pack 0

- New functionality
- New delegates, methods, and properties
- Obsoleted methods

### New functionality

#### Other major enhancements

- Import annotations into drawings. See IView::ImportAnnotations.
- New IRenderMaterial properties. See New delegates, methods, and properties.
- Add or edit floor appearances of model scenes. See ISwScene::AddOrEditFloorAppearance and ISwScene::GetFloorAppearance.
- Support for texture mapping of non-linear types, including surface projections. See IFace2::GetTessTriStripTextures and IPartDoc::GetTessTriStripTextures.
- Improved performance when reloading a SOLIDWORKS model from disk by reloading only selected references. See IModelDocExtension::ReloadWithReferences.

### New delegates, methods, and properties

#### DDrawingDocEvents Handlers

- DDrawingDocEvents_DrawingStateChangeNotifyEventHandler

#### ICalloutAngleVariable Interface

- ICalloutAngleVariable::Precision

#### IFace2 Interface

- IFace2::GetTessTriStripTextures

#### IModelDocExtension Interface

- IModelDocExtension::ReloadWithReferences

#### IPartDoc Interface

- IPartDoc::GetTessTriStripTextures

#### IRenderMaterial Interface

- IRenderMaterial::AboutAxis
- IRenderMaterial::AlongAxis
- IRenderMaterial::BumpStrength (obsoletes IRenderMaterial::BumpAmplitude)
- IRenderMaterial::CustomHoleMeshFile
- IRenderMaterial::DimpleSize
- IRenderMaterial::FaceWidth
- IRenderMaterial::HoleMeshSize
- IRenderMaterial::KnurlAngle
- IRenderMaterial::KnurlHeightCap
- IRenderMaterial::OffsetLatitude
- IRenderMaterial::OffsetLongitude
- IRenderMaterial::SurfaceFinishFile (obsoletes IRenderMaterial::BumpTextureFilename)
- IRenderMaterial::SurfaceFinishFileNormalMap
- IRenderMaterial::SurfaceFinishShaderType (obsoletes IRenderMaterial::BumpMap)

#### ISwScene Interface

- ISwScene::AddOrEditFloorAppearance
- ISwScene::GetFloorAppearance

#### IView Interface

- IView::ImportAnnotations
- IView::InsertBomTable6 (obsoletes IView::InsertBomTable5)

### Obsoleted methods

#### IRenderMaterial Interface

- IRenderMaterial::BumpAmplitude (superseded by IRenderMaterial::BumpStrength)
- IRenderMaterial::BumpMap (superseded by IRenderMaterial::SurfaceFinishShaderType)
- IRenderMaterial::BumpTextureFilename (superseded by IRenderMaterial::SurfaceFinishFile)

#### IView Interface

- IView::InsertBomTable5 (superseded by IView::InsertBomTable6)
