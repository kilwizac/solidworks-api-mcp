---
type: method
interface: IAssemblyDoc
member: AddDistanceMate
returns: Mate2
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddDistanceMate

Adds a distance mate to this assembly.

## Signature

```csharp
Mate2 AddDistanceMate(System.Int32 AlignFromEnum, System.Boolean Flip, System.Double Distance, System.Double DistanceAbsUpperLimit, System.Double DistanceAbsLowerLimit, System.Int32 FirstArcCondition, System.Int32 SecondArcCondition, out System.Int32 ErrorStatus)
```

## Parameters

- `AlignFromEnum` (System.Int32): Type of alignment as defined in swMateAlign_e
- `Flip` (System.Boolean): True to flip mate entities, false to not (see Remarks)
- `Distance` (System.Double): Distance value (see Remarks)
- `DistanceAbsUpperLimit` (System.Double): Absolute maximum distance value (see Remarks)
- `DistanceAbsLowerLimit` (System.Double): Absolute minimum distance value (see Remarks)
- `FirstArcCondition` (System.Int32): First arc condition as defined in swDistanceMateArcConditions_e; valid only for cylindrical distance mates (see Remarks)
- `SecondArcCondition` (System.Int32): Second arc condition as defined in swDistanceMateArcConditions_e; valid only for cylindrical distance mates (see Remarks)
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Return Value

IMate2

## Remarks

To specify a distance mate without limits, set the DistanceAbsUpperLimit and DistanceAbsLowerLimit parameters equal to the Distance parameter.

If the mate is applied to the closest position that meets the mate condition specified by Distance, then setting Flip to true moves the components to the other possible mate position.

For cylindrical distance mates only, the following FirstArcCondition-to-SecondArcCondition distance combinations are possible:

| FirstArcCondition as defined in swDistanceMateArcConditions_e | to | SecondArcCondition as defined in swDistanceMateArcConditions_e |
|---|---|---|
| swArcCondition_Center |  | swArcCondition_Center |
| swArcCondition_Center |  | swArcCondition_Minimum |
| swArcCondition_Center |  | swArcCondition_Maximum |
| swArcCondition_Minimum |  | swArcCondition_Center |
| swArcCondition_Minimum |  | swArcCondition_Minimum |
| swArcCondition_Minimum |  | swArcCondition_Maximum |
| swArcCondition_Maximum |  | swArcCondition_Center |
| swArcCondition_Maximum |  | swArcCondition_Minimum |
| swArcCondition_Maximum |  | swArcCondition_Maximum |

To add a distance mate:
1. Call IModelDocExtension::SelectByRay and ISelectionMgr::GetSelectedObject6 to get each mate entity. (For cylindrical distance mates, the selections must be two cylindrical faces or one cylindrical face and one axis.)
2. Call IModelDoc2::ClearSelection2.
3. Call IEntity::Select4 to select each entity.
4. Call this method.
5. Call IModelDoc2::EditRebuild3 after the mate is created.

If entities are not preselected, then ErrorStatus is swAddMateError_e.swAddMateError_IncorrectSelections, and nothing is returned.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Add and Edit Distance Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_VB.htm)
- [Add and Edit Distance Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_VBNET.htm)
- [Add and Edit Distance Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.AddMate5`
- `IAssemblyDoc.EditDistanceMate`
- `IMate2.DistanceFirstArcCondition`
- `IMate2.DistanceSecondArcCondition`
