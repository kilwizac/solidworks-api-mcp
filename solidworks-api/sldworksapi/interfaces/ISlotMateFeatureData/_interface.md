---
type: interface
interface: ISlotMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# ISlotMateFeatureData

Allows access to a slot mate feature.

## Remarks

A slot mate is a mate between:
- A bolt and either a straight slot or an arced slot.
- Two slots, straight or arced

IMateFeatureData is the parent of this mate interface.

To create a slot mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ISlotMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify other properties of the SlotMateFeatureData object. as required.

To edit a slot mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a SlotMateFeatureData object.
3. Modify the SlotMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this slot mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Slot Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Slot_Mate_Example_CSharp.htm)
- [Example on the help page of ISlotMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlotMateFeatureData.html)
