---
type: method
interface: IAssemblyDoc
member: EditMate4
returns: void
docset: sldworksapi
deprecated: true
since_version: 2016 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.EditMate4

Obsolete. See the Remarks in each standard, advanced, and mechanical mate's feature data interface.

## Signature

```csharp
void EditMate4(System.Int32 MateTypeFromEnum, System.Int32 AlignFromEnum, System.Boolean Flip, System.Double Distance, System.Double DistanceAbsUpperLimit, System.Double DistanceAbsLowerLimit, System.Double GearRatioNumerator, System.Double GearRatioDenominator, System.Double Angle, System.Double AngleAbsUpperLimit, System.Double AngleAbsLowerLimit, System.Boolean ForPositioningOnly, System.Boolean LockRotation, System.Int32 WidthMateOption, System.Boolean RepairMatesWithSameMissingEntity, out System.Int32 ErrorStatus)
```

## Parameters

- `MateTypeFromEnum` (System.Int32): Type of mate as defined in swMateType_e
- `AlignFromEnum` (System.Int32): Type of alignment as defined in swMateAlign_e
- `Flip` (System.Boolean): True to flip the mate components, false to not
- `Distance` (System.Double): Distance value; valid only if MateTypeFromEnum is swMateType_e.swMateDISTANCE
- `DistanceAbsUpperLimit` (System.Double): Absolute maximum distance allowed; valid only if MateTypeFromEnum is swMateType_e.swMateDISTANCE
- `DistanceAbsLowerLimit` (System.Double): Absolute minimum distance allowed; valid only if MateTypeFromEnum is swMateType_e.swMateDISTANCE
- `GearRatioNumerator` (System.Double): Gear ratio numerator value; valid only if MateTypeFromEnum is swMateType_e.swMateGEAR
- `GearRatioDenominator` (System.Double): Gear ratio denominator value; valid only if MateTypeFromEnum is swMateType_e.swMateGEAR
- `Angle` (System.Double): Angle value; valid only if MateTypeFromEnum is swMateType_e.swMateANGLE
- `AngleAbsUpperLimit` (System.Double): Absolute maximum angle allowed; valid only if MateTypeFromEnum is swMateType_e.swMateANGLE
- `AngleAbsLowerLimit` (System.Double): Absolute minimum angle allowed; valid only if MateTypeFromEnum is swMateType_e.swMateANGLE
- `ForPositioningOnly` (System.Boolean): True to only position the components according to the mating relationship and not return a mate, false to return a mate
- `LockRotation` (System.Boolean): True to lock component rotation, false to not
- `WidthMateOption` (System.Int32): Width mate options as defined in swMateWidthOptions_e; valid only if MateTypeFromEnum is swMateType_e.swMateWIDTH
- `RepairMatesWithSameMissingEntity` (System.Boolean): True to repair all mates missing the same mate entity, false to not
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Remarks

To edit:
- Standard, advanced, and mechanical mates created using IAssemblyDoc::CreateMate, follow the steps to edit the mate in the Remarks of the mate's feature data interface.
- Misaligned concentric mates, use IAssemblyDoc::EditConcentricMate.
- Distance mates, use IAssemblyDoc::EditDistanceMate.

If repairing all mates missing the same mate entity, then select the following items in the following order before calling this method:
1. Mate feature to repair.
2. Two model items to mate (that is, two faces, edge and face, and so on). The two model items must be selected with a selection mark of 1. See ISelectData or IModelDocExtension::SelectByID2 for details on using selection marks.

If MateTypeFromEnum is swMateType_e.swMateDISTANCE or swMateType_e.swMateANGLE, and the mate is applied to the closest position that meets the mate condition specified by Distance or Angle, then setting Flip to true moves the components to the other possible mate position.

This method does not support editing Inplace mates.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Repair Mates Missing Same Mate Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Repair_Mates_Missing_Same_Mate_Entity_Example_CSharp.htm)
- [Repair Mates Missing Same Mate Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Repair_Mates_Missing_Same_Mate_Entity_Example_VBNET.htm)
- [Repair Mates Missing Same Mate Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Repair_Mates_Missing_Same_Mate_Entity_Example_VB.htm)

## See Also

- `IAssemblyDoc.AddMate5`
- `IAssemblyDoc.AddConcentricMateWithTolerance`
