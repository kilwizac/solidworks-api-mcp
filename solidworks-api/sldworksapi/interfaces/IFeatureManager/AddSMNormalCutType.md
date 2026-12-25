---
type: method
interface: IFeatureManager
member: AddSMNormalCutType
returns: void
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [features]
---

# IFeatureManager.AddSMNormalCutType

Obsolete. See IFeatureManager::CreateFeature and the Remarks in ISMNormalCutGroupData, and ISMNormalCutFeatureData2.

## Signature

```csharp
void AddSMNormalCutType(System.Boolean AutoPropagation, System.Boolean Optimize, System.Boolean BExtent)
```

## Parameters

- `AutoPropagation` (System.Boolean): True to automatically propagate the Normal Cut, false to not
- `Optimize` (System.Boolean): True to optimize geometry, false to not
- `BExtent` (System.Boolean): True to maximize the cutout using the top and bottom intersection profiles, false to use an offset plane

## Remarks

To create a Normal Cut feature in a sheet metal part, call:
1. IFeatureManager::AddSMNormalCut.
2. IFeatureManager::AddSMNormalCutType.
3. IModelDocExtension::SelectByID2 with Mark = 1 to select the cut-extrude faces that you wish to make Normal Cuts.
4. IModelDocExtension::SelectByID2 with Mark = 2 to select the group of cut-extrude faces.
5. IModelDocExtension::SelectByID2 with Mark = 4 to select the offset plane, if BExtent is false.
6. (Optional) IModelDocExtension::SelectByID2 with Mark = 8 to select the direction of normal cut, if BExtent is true.
7. IFeatureManager::FinishSMNormalCut.
8. ISMNormalCutFeatureData::Offset to change the profile of the Normal Cut.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of IFeatureManager.AddSMNormalCutType](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~AddSMNormalCutType.html)

## See Also

- `ISMNormalCutFeatureData`
