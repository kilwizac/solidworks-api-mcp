---
type: pattern
title: Release Notes 2026
categories: [documents]
---

# Release Notes 2026

This topic provides you with quick access to the enhancements in SOLIDWORKS API 2026.

## Service Pack 3

### New interfaces, methods, and properties

#### IVersionCompatibilityItem Interface

- IVersionCompatibilityItem::IncompatibleObject
- IVersionCompatibilityItem::Version
- IVersionCompatibilityItem::ID
- IVersionCompatibilityItem::Message
- IVersionCompatibilityItem::Action

#### IModelDocExtension Interface

- IModelDocExtension::CheckVersionCompatibility

#### DSldWorksEvents Handlers

- DSldWorksEvents_FileSaveToVersionFailNotifyEventHandler

#### DAssemblyDocEvents Handlers

- DAssemblyDocEvents_AddDependencyNotifyEventHandler
- DAssemblyDocEvents_DeleteDependencyNotifyEventHandler

#### DDrawingDocEvents Handlers

- DDrawingDocEvents_AddDependencyNotifyEventHandler
- DDrawingDocEvents_DeleteDependencyNotifyEventHandler

#### DPartDocEvents Handlers

- DPartDocEvents_AddDependencyNotifyEventHandler
- DPartDocEvents_DeleteDependencyNotifyEventHandler

## Service Pack 2

### New interfaces, methods, and properties

#### IComponent2 Interface

- IComponent2::HasAssemblyFeatures

#### IDimXpertAngleBetweenCircularDimTol Interface

- IDimXpertAngleBetweenCircularDimTol::CenterFeature
- IDimXpertAngleBetweenCircularDimTol::GetActPlaneVector
- IDimXpertAngleBetweenCircularDimTol::GetNomPlaneVector
- IDimXpertAngleBetweenCircularDimTol::OriginFeature
- IDimXpertAngleBetweenCircularDimTol::Supplement

#### IDimXpertPart Interface

- IDimXpertPart::InsertAngleDimension

#### IDimXpertRefPlaneFeature Interface

- IDimXpertRefPlaneFeature::GetNominalPlane

#### IGTol Interface

- IGTol::GetAllOver
- IGTol::SetAllOver

#### IView Interface

- IView::RootDrawingComponent2 (obsoletes IView::RootDrawingComponent)

## Service Pack 1

### New properties and method

#### IBoundingBoxFeatureData Interface

- IBoundingBoxFeatureData::CoordinateSystem
- IBoundingBoxFeatureData::lwtaDirectionType

#### IDSPBRMaterial Interface

- IDSPBRMaterial::ClearcoatNormalStrength
- IDSPBRMaterial::EmissionColorTexture
- IDSPBRMaterial::MetallicTexture
- IDSPBRMaterial::NormalStrength
- IDSPBRMaterial::TransparencyTexture

#### IModelDocExtension Interface

- IModelDocExtension::ActivateFeatureMgrViewx64
- IModelDocExtension::AddFeatureMgrView3x64
- IModelDocExtension::DeActivateFeatureMgrViewx64

#### IModelView Interface

- IModelView::UpAxisFlyout

## Service Pack 0

- New functionality
- New interfaces
- New delegates, methods, and properties

### New functionality

- Display the Dassault Systemes Physically Based Rendering (DSPBR) appearance visual style. See IDSPBRMaterial, IRenderMaterial::GetDSPBRMaterial, and IRenderMaterial::HasDSPBRProperties.
- Add family tables to drawings and edit them. See IFamilyTableAnnotation, IFamilyTableFeature, ISheet::InsertFamilyTable.
- Get top-level items in body folders. See IBodyFolder::GetTopLevelFeatureCount and IBodyFolder::GetTopLevelFeatures.
- Receive notifications when reordering solid body folders. See DAssemblyDocEvents_SolidBodyFolderReorderNotifyEventHandler and DPartDocEvents_SolidBodyFolderReorderNotifyEventHandler.
- Get and set the edge thickness when the display style is set to "Shaded with Edges". See ISldWorks::ShadedEdgeThickness.
- Move parent drawing views independently of child views and receive notifications when changing view positions. See IView::SetViewPosition and DDrawingDocEvents_ViewPositionChangeNotifyEventHandler.

### New interfaces

#### IDSPBRMaterial Interface

- IDSPBRMaterial::AbbeNumber
- IDSPBRMaterial::Albedo
- IDSPBRMaterial::AlbedoTexture
- IDSPBRMaterial::Anisotropy
- IDSPBRMaterial::AnisotropyRotation
- IDSPBRMaterial::AttenuationColor
- IDSPBRMaterial::AttenuationDistance
- IDSPBRMaterial::ClearCoat
- IDSPBRMaterial::ClearCoatNormalTexture
- IDSPBRMaterial::ClearCoatRoughness
- IDSPBRMaterial::CutoutOpacity
- IDSPBRMaterial::CutoutOpacityTexture
- IDSPBRMaterial::Displacement
- IDSPBRMaterial::DisplacementTexture
- IDSPBRMaterial::EmissionColor
- IDSPBRMaterial::EmissionEnergyNormalization
- IDSPBRMaterial::EmissionMode
- IDSPBRMaterial::EmissionValue
- IDSPBRMaterial::FlakeColor
- IDSPBRMaterial::FlakeCoverage
- IDSPBRMaterial::FlakeRoughness
- IDSPBRMaterial::FlakeSize
- IDSPBRMaterial::FlakeTexture
- IDSPBRMaterial::FlipFlop
- IDSPBRMaterial::FlipFlopColor
- IDSPBRMaterial::IndexOfRefraction
- IDSPBRMaterial::Metallic
- IDSPBRMaterial::NormalTexture
- IDSPBRMaterial::RealViewToDSPBRTextureScale
- IDSPBRMaterial::Roughness
- IDSPBRMaterial::RoughnessTexture
- IDSPBRMaterial::SheenColor
- IDSPBRMaterial::SheenRoughness
- IDSPBRMaterial::Specular
- IDSPBRMaterial::SpecularTintColor
- IDSPBRMaterial::SubsurfaceAnisotropy
- IDSPBRMaterial::SubsurfaceColor
- IDSPBRMaterial::SubType
- IDSPBRMaterial::ThinFilm
- IDSPBRMaterial::ThinFilmIOR
- IDSPBRMaterial::ThinFilmThickness
- IDSPBRMaterial::ThinFilmThicknessTexture
- IDSPBRMaterial::ThinWalled
- IDSPBRMaterial::Translucency
- IDSPBRMaterial::TranslucencyColor
- IDSPBRMaterial::Transparency
- IDSPBRMaterial::Version

#### IFamilyTableAnnotation Interface

- IFamilyTableAnnotation::FamilyTableFeature
- IFamilyTableAnnotation::GetSheet

#### IFamilyTableFeature Interface

- IFamilyTableFeature::GetConfigurations
- IFamilyTableFeature::GetFeature
- IFamilyTableFeature::GetFollowConfigTreeOrder
- IFamilyTableFeature::GetModelName
- IFamilyTableFeature::GetSequenceNumberIncrement
- IFamilyTableFeature::GetSequenceStartNumber
- IFamilyTableFeature::GetTableAnnotationCount
- IFamilyTableFeature::GetTableAnnotations
- IFamilyTableFeature::GetUseAllConfigurations
- IFamilyTableFeature::SetConfigurations
- IFamilyTableFeature::SetFollowConfigTreeOrder
- IFamilyTableFeature::SetSequenceNumberIncrement
- IFamilyTableFeature::SetSequenceStartNumber
- IFamilyTableFeature::SetUseAllConfigurations

### New delegates, methods, and properties

#### DAssemblyDocEvents Handlers

- DAssemblyDocEvents_SolidBodyFolderReorderNotifyEventHandler

#### DDrawingDocEvents Handlers

- DDrawingDocEvents_ViewPositionChangeNotifyEventHandler

#### DPartDocEvents Handlers

- DPartDocEvents_SolidBodyFolderReorderNotifyEventHandler

#### IBodyFolder Interface

- IBodyFolder::GetTopLevelFeatureCount
- IBodyFolder::GetTopLevelFeatures

#### ISheet Interface

- ISheet::InsertFamilyTable

#### IRenderMaterial Interface

- IRenderMaterial::GetDSPBRMaterial
- IRenderMaterial::HasDSPBRProperties

#### ISldWorks Interface

- ISldWorks::ShadedEdgeThickness

#### IView Interface

- IView::SetViewPosition
