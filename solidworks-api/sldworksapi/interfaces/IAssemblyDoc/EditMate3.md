---
type: method
interface: IAssemblyDoc
member: EditMate3
returns: void
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.EditMate3

Obsolete. Superseded by IAssemblyDoc::EditMate4.

## Signature

```csharp
void EditMate3(System.Int32 MateTypeFromEnum, System.Int32 AlignFromEnum, System.Boolean Flip, System.Double Distance, System.Double DistanceAbsUpperLimit, System.Double DistanceAbsLowerLimit, System.Double GearRatioNumerator, System.Double GearRatioDenominator, System.Double Angle, System.Double AngleAbsUpperLimit, System.Double AngleAbsLowerLimit, System.Boolean ForPositioningOnly, System.Boolean LockRotation, System.Int32 WidthMateOption, out System.Int32 ErrorStatus)
```

## Parameters

- `MateTypeFromEnum` (System.Int32): Type of mate as defined in swMateType_e
- `AlignFromEnum` (System.Int32): Type of alignment as defined in swMateAlign_e
- `Flip` (System.Boolean): True to flip the component, false to not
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
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Remarks

The first selections should be the two items that are mated (that is, two faces, edge and face, and so on), and the third selection should be the mate feature to be edited. The mate feature must be selected last. The two mated items must be selected with a selection mark of 1. See ISelectData or IModelDocExtension::SelectByID2 for details on using selection marks.

If MateTypeFromEnum is swMateType_e.swMateDISTANCE or swMateType_e.swMateANGLE, and the mate is applied to the closest position that meets the mate condition specified by Distance or Angle, then setting Flip to true moves the assembly to the other possible mate position.

This method does not support editing Inplace mates.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Edit Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VBNET.htm)
- [Edit Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.AddMate5`
