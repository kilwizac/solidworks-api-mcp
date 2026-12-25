---
type: interface
interface: IMateControllerFeatureData
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IMateControllerFeatureData

Allows access to a mate controller feature.

## Remarks

To create a mate controller feature:
- Use IAssemblyDoc::IsSupportedMatesAvailable to determine whether supportive mates exist for the assembly.

If true:
1. Call IAssemblyDoc::CollectAllSupportiveMates.
2. Pre-select the supportive mates to use to create the mate controller. Or call IMateControllerFeatureData::Initialize, passing in the supportive mates. Mates passed into the Initialize method are given precedence over pre-selected mates. The array passed in must contain IDispatch objects.
3. Call IFeatureManager::CreateDefinition to create an IMateControllerFeatureData object.
4. Call IMateControllerFeatureData::AddNewPosition to add a new mate position to the mate controller.
5. Call IMateControllerFeatureData::SetValues to set the values for all mates in a given mate position. If values are not specified or invalid values are specified, then the mate controller feature is created with default mate values (i.e., values used when the mate was created).
6. Call IFeatureManager::CreateFeature, passing in the IMateControllerFeatureData object.
7. Call IFeatureManager::GetCreateFeatureErrors.

To edit a mate controller feature, call:
1. IFeature::GetDefinition
2. IMateControllerFeatureData::AccessSelections
3. IFeature::ModifyDefinition
4. IMateControllerFeatureData::ReleaseSelectionAccess

For more information about the Mate Controller feature, see the SOLIDWORKS Design user-interface help > Assemblies > Mates > Mate Controller topic.

## Availability

Listed as new in SOLIDWORKS 2023 SP0 by the release notes.

## Examples

- [Create Mate Controller (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Mate_Controller_Example_VBNET.htm)
- [Create Mate Controller (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Mate_Controller_Example_CSharp.htm)
- [Example on the help page of IMateControllerFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMateControllerFeatureData.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
