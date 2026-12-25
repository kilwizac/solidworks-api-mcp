---
type: interface
interface: ILibraryFormToolFeatureData
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
---

# ILibraryFormToolFeatureData

Allows access to library forming tool feature data.

## Remarks

To create a library forming tool feature:
1. Ensure that the Sheet Metal tab is visible on the CommandManager toolbar.
2. Call IModelDocExtension::SelectByRay to select a flat face (with Mark = 0) on which to use a forming tool.
3. Call IFeatureManager::CreateDefinition(swFmFormToolInstance) to create this feature data object.
4. Call ILibraryFormToolFeatureData::OverrideDocumentSettings to specify flat pattern visibility options.
5. Specify the forming tool and its rotation angle for placement using ILibraryFormToolFeatureData::FormToolConfiguration, FormToolPath, LinkToFormTool, and RotationAngle.
6. Call IFeatureManager::CreateFeature to create the feature.

To modify a library form tool feature:
1. Select a new location by clicking on a flat face in the graphics area where to re-position and/or replace the forming tool.
2. Call IFeature::GetDefinition to obtain this feature data object.
3. Call ILibraryFormToolFeatureData::AccessSelections.
4. Specify ILibraryFormToolFeatureData::SetPlacementFace to re-position the forming tool.
5. Call ILibraryFormToolFeatureData::OverrideDocumentSettings to change the flat pattern visibility options.
6. Modify ILibraryFormToolFeatureData::FormToolConfiguration, FormToolPath (a change to FormToolPath changes the feature name), LinkToFormTool, and RotationAngle.
7. Call IFeature::ModifyDefinition to finalize any changes or ILibraryFormToolFeatureData::ReleaseSelectionAccess if no changes were made.

Forming tools are dies that dent, bend, stretch, or otherwise form sheet metal. For more information about forming tools, see the SOLIDWORKS Design user-interface online help > Sheet Metal > Using Forming Tools with Sheet Metal topics.

## Availability

Listed as new in SOLIDWORKS 2025 SP2 by the release notes.

## Examples

- [Create Forming Tool Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Forming_Tool_Feature_Example_VBNET.htm)
- [Create Forming Tool Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Forming_Tool_Feature_Example_CSharp.htm)
- [Example on the help page of ILibraryFormToolFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILibraryFormToolFeatureData.html)

## See Also

- `IFeatureManager.CreateFormTool2`
- `IView.InsertPunchTable`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
