---
type: interface
interface: ISMNormalCutFeatureData2
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
---

# ISMNormalCutFeatureData2

Allows access to a sheet metal normal cut feature.

## Remarks

Extruded cuts that pierce models at an angle have non-normal side walls. To make these side walls normal, you create a normal cut feature.

To create a normal cut feature:
1. Open a sheet metal part that has a cut-extrude with non-normal side walls.
2. Call IFeatureManager::CreateDefinition(swFmNormalCut) to access this interface.
3. Set non-entity properties on this interface.
4. Use IModelDocExtension::SelectByRay or IModelDocExtension::SelectByID2 with Mark = 4 to select the offset plane, only if ISMNormalCutFeatureData2::NormalCutParameters is set to swNormalCutParameters_e.swNormalCutOffsetPlane.
5. Use IModelDocExtension::SelectByRay or IModelDocExtension::SelectByID2 with Mark = 8 to select the direction of the normal cut, only if ISMNormalCutFeatureData2::NormalCutParameters is set to swNormalCutParameters_e.swNormalCutExtent.
6. Use IModelDocExtension::SelectByRay or IModelDocExtension::SelectByID2 with Mark = 1 to select each non-normal face in the group. If ISMNormalCutFeatureData2::AutoPropagation is set to true, then all faces tangent to a selected face are automatically added to the face group.
7. Call ISMNormalCutFeatureData2::CreateGroup to access ISMNormalCutGroupData.
8. Repeat steps 6 and 7 as many times as you have face groups. Call IModelDoc2::ClearSelection2 after each face group is created.
9. Call IFeatureManager::CreateFeature.

To edit a normal cut feature:
1. Call IFeature::GetDefinition to get this feature data object for a selected normal cut feature.
2. Call ISMNormalCutFeatureData2::AccessSelections. Note: Any selections made *before* this call are invalid. To edit the properties of this feature, you must re-select their entities during the editing session, i.e., after calling ISMNormalCutFeatureData2::AccessSelections. (See step 5.)
3. Call ISMNormalCutFeatureData2::GetGroupNames and ISMNormalCutFeatureData2::GetGroupByName to access ISMNormalCutGroupData for an existing face group.
4. Call ISMNormalCutFeatureData2::CreateGroup to create another face group if needed.
5. Modify cut direction, offset plane reference, or other properties on ISMNormalCutFeatureData2 as needed. To select property entities, use IModelDocExtension::SelectByRay or IModelDocExtension::SelectByID2 followed by ISelectionMgr::GetSelectedObject6. You can also use IEntity::Select4.
6. Call IFeature::ModifyDefinition if you modifed the feature or ISMNormalCutFeatureData2::ReleaseSelectionAccess if you did not.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Normal Cut Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Normal_Cut_Feature_Example_CSharp.htm)
- [Example on the help page of ISMNormalCutFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISMNormalCutFeatureData2.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
