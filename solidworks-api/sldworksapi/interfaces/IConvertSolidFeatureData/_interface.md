---
type: interface
interface: IConvertSolidFeatureData
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
---

# IConvertSolidFeatureData

Allows access to a convert solid feature.

## Remarks

To create a ConvertSolid feature:
1. Ensure that the Sheet Metal tab is visible on the CommandManager toolbar.
2. Call IModelDocExtension::SelectByID2 to select the fixed face (with Mark=0) and bend edges (with Mark=1).
3. Call IFeatureManager::CreateDefinition(swFmSolidToSheetMetal) to create this feature data object.
4. Instantiate and specify the ICustomBendAllowance object.
5. Call IConvertSolidFeatureData::Initialize.
6. Call IFeatureManager::CreateFeature to create the ConvertSolid feature.

To modify a ConvertSolid feature:
1. Call IFeature::GetDefinition to obtain this feature data object.
2. Call IConvertSolidFeatureData::AccessSelections.
3. Modify properties as needed.
4. Call IFeature::ModifyDefinition to finalize any changes or IConvertSolidFeatureData::ReleaseSelectionAccess if no changes were made.

For more information about converting solids or surface bodies to sheet metal parts, see the SOLIDWORKS Design user-interface online help > Sheet Metal > Comparing Sheet Metal Design Methods > Convert to Sheet Metal Tool topics.

## Availability

Listed as new in SOLIDWORKS 2025 SP2 by the release notes.

## Examples

- [Create ConvertSolid Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_ConvertSolid_Feature_Example_VBNET.htm)
- [Create ConvertSolid Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_ConvertSolid_Feature_Example_CSharp.htm)
- [Example on the help page of IConvertSolidFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConvertSolidFeatureData.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
