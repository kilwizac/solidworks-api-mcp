---
type: method
interface: IAssemblyDoc
member: AddMate4
returns: Mate2
docset: sldworksapi
deprecated: true
since_version: 2014 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddMate4

Obsolete. Superseded by IAssemblyDoc::AddMate5.

## Signature

```csharp
Mate2 AddMate4(System.Int32 MateTypeFromEnum, System.Int32 AlignFromEnum, System.Boolean Flip, System.Double Distance, System.Double DistanceAbsUpperLimit, System.Double DistanceAbsLowerLimit, System.Double GearRatioNumerator, System.Double GearRatioDenominator, System.Double Angle, System.Double AngleAbsUpperLimit, System.Double AngleAbsLowerLimit, System.Boolean ForPositioningOnly, System.Boolean LockRotation, out System.Int32 ErrorStatus)
```

## Parameters

- `MateTypeFromEnum` (System.Int32): Type of mate as defined in swMateType_e (see Remarks)
- `AlignFromEnum` (System.Int32): Type of alignment as defined in swMateAlign_e
- `Flip` (System.Boolean): True to flip the component, false otherwise
- `Distance` (System.Double): Distance value to use with distance or limit mates
- `DistanceAbsUpperLimit` (System.Double): Absolute maximum distance value (see Remarks)
- `DistanceAbsLowerLimit` (System.Double): Absolute minimum distance value (see Remarks)
- `GearRatioNumerator` (System.Double): Gear ratio numerator value for gear mates
- `GearRatioDenominator` (System.Double): Gear ratio denominator value for gear mates
- `Angle` (System.Double): Angle value to use with angle mates
- `AngleAbsUpperLimit` (System.Double): Absolute maximum angle value
- `AngleAbsLowerLimit` (System.Double): Absolute minimum angle value
- `ForPositioningOnly` (System.Boolean): True to only position the components according to the mating relationship and not return a mate, false to return a mate
- `LockRotation` (System.Boolean): True to lock component rotation, false to not
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Remarks

The difference between this method and the now obsolete IAssemblyDoc::AddMate3 is that this method's LockRotation parameter provides the option to lock the rotation of components in the mate.

To specify a distance mate without limits, set the DistanceAbsUpperLimit and DistanceAbsLowerLimit parameters equal to the Distance parameter.

If MateTypeFromEnum is swMateType_e.swMateDISTANCE or swMateType_e.swMateANGLE, and the mate is applied to the closest position that meets the mate condition specified by Distance or Angle, then setting Flip to true moves the assembly to the other possible mate position.

To add a mate:
1. Call IModelDoc2::ClearSelection2 before selecting entities to mate.
2. Call IModelDocExtension::SelectByID2 to select each entity to mate.
   | If MateTypeFromEnum is... | Use selection mark... |
   |---|---|
   | swMateType_e.swMateCAMFOLLOWER | 8 |
   | swMateType_e.swMateWIDTH | 16 |
   | Other swMateType_e option | 1 |
3. Call this method.
4. Call IModelDoc2::ClearSelection2 after the mate is created.

If nothing is preselected, then ErrorStatus is swAddMateError_IncorrectSelections, and nothing is returned.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
