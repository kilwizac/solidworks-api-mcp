---
type: method
interface: IAssemblyDoc
member: AddMate3
returns: Mate2
docset: sldworksapi
deprecated: true
since_version: 2005 SP2
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddMate3

Obsolete. Superseded by IAssemblyDoc::AddMate4.

## Signature

```csharp
Mate2 AddMate3(System.Int32 MateTypeFromEnum, System.Int32 AlignFromEnum, System.Boolean Flip, System.Double Distance, System.Double DistanceAbsUpperLimit, System.Double DistanceAbsLowerLimit, System.Double GearRatioNumerator, System.Double GearRatioDenominator, System.Double Angle, System.Double AngleAbsUpperLimit, System.Double AngleAbsLowerLimit, System.Boolean ForPositioningOnly, out System.Int32 ErrorStatus)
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
- `AngleAbsLowerLimit` (System.Double): Absolute maximum angle value
- `ForPositioningOnly` (System.Boolean): True to only position the components according to the mating relationship and not create and return a mate, false to not
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Return Value

IMate2

## Remarks

To specify a distance mate without limits, set the DistanceAbsUpperLimit and DistanceAbsLowerLimit arguments equal to the distance argument's value.

If MateTypeFromEnum is swMateDISTANCE or swMateANGLE when the mate is applied to the closest position that meets the mate condition specified by distance or angle, then setting Flip to true moves the assembly to the other possible mate position.

To add a mate:
1. Call IModelDoc2::ClearSelection2 before selecting entities to mate.
2. Call IModelDocExtension::SelectByID2 to select entities to mate.
   If MateTypeFromEnum is swMateCAMFOLLOWER, then use a selection mark of 8 for the cam-follower face.
   If MateTypeFromEnum is swMateWIDTH and uses tab selections, then use a selection mark of 16. If MateTypeFromEnum is anything else, then use a selection mark of 1.
3. Call this method.
4. Call IModelDoc2::ClearSelection2 after the mate is created.

If nothing is preselected, then ErrorStatus is swAddMateError_IncorrectSelections, and nothing is returned.

## Availability

SOLIDWORKS 2005 SP2, Revision Number 13

## See Also

- `IAssemblyDoc.EditMate2`
- `IAssemblyDoc.CopyWithMates`
