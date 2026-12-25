---
type: interface
interface: IMirrorComponentFeatureData
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
---

# IMirrorComponentFeatureData

Allows access to a mirror component feature.

## Remarks

Before calling IFeatureManager::CreateDefinition to access this interface, you can pre-select the entities needed to create the mirror component feature:

| To specify... | Call IModelDocExtension::SelectByID2 using selection Mark... |
|---|---|
| Mirror plane | 1 |
| Components to mirror | 2 |
| Alignment references | 4 |

To create a basic Mirror Component feature, use at a minimum:
- IMirrorComponentFeatureData::MirrorPlane
- IMirrorComponentFeatureData::ComponentsToInstanceAlignToComponentOrigin
- (Optional) IMirrorComponentFeatureData::MirrorType (if not explicitly set, defaults to swMirrorComponentMirrorType_e.swMirrorType_CenterOfBoundingBox)
- (Optional) IMirrorComponentFeatureData::ComponentOrientationsAlignToComponentOrigin (if not explicitly set, defaults to swMirrorComponentOrientation2_e.swOrientation_MirroredX_MirroredY)

To create a mirror instance as a copy of the component, positioned symmetrically about a plane in one of four orientations (for fully symmetric components, all four orientations are true mirrors), use:
- MirrorPlane
- MirrorType
- ComponentOrientationsAlignToComponentOrigin
- ComponentOrientationsAlignToSelection
- ComponentsToInstanceAlignToComponentOrigin
- ComponentsToInstanceAlignToSelection
- AlignmentReferences
- FlipDirections
- SyncFlexibleSubAssemblies

To create a new opposite-hand version of the component (a true mirror of a nonsymmetric component), positioned symmetrically about a plane, use:
- MirrorPlane
- MirrorType
- CreateDerivedConfigurations
- OppositeHandComponents
- MirrorComponentsFolderLocation
- PlaceFilesInOneFolder
- MirroredComponentFilenames
- NameModifier
- NameModifierType
- ReplaceFileLocations
- MirrorTransferOptions
- DimXpertScheme
- BreakLinksToOriginalPart
- PreserveZAxis
- PropagateFromOriginalPart

After specifying this interface as needed, call IFeatureManager::CreateFeature to create the feature.

This interface is analogous in functionality to the Mirror Components PropertyManager. See the following topics in the SOLIDWORKS Design user-interface help for more information:
- Comparing Types of Mirror Components
- Mirroring Components

## Availability

Listed as new in SOLIDWORKS 2020 SP0 by the release notes.

## Examples

- [Mirror Components II (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Components_II_Example_VB.htm)
- [Mirror Components II (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Components_II_Example_VBNET.htm)
- [Mirror Components II (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Components_II_Example_CSharp.htm)

## See Also

- `IComponent2.IsMirrored`
- `IPartDoc.IsMirrored`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
