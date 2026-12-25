---
type: method
interface: IFeatureManager
member: HoleWizard4
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.HoleWizard4

Obsolete. Superseded by IFeatureManager::HoleWizard5.

## Signature

```csharp
Feature HoleWizard4(System.Int32 GenericHoleType, System.Int32 StandardIndex, System.Int32 FastenerTypeIndex, System.String SSize, System.Int16 EndType, System.Double Diameter, System.Double Depth, System.Double Value1, System.Double Value2, System.Double Value3, System.Double Value4, System.Double Value5, System.Double Value6, System.Double Value7, System.Double Value8, System.Double Value9, System.Double Value10, System.Double Value11, System.Double Value12, System.String ThreadClass, System.Boolean RevDir, System.Boolean UseFeatScope, System.Boolean UseAutoSelect, System.Boolean AssemblyFeatureScope, System.Boolean AutoSelectComponents, System.Boolean PropagateFeatureToParts)
```

## Parameters

- `GenericHoleType` (System.Int32): Hole type as defined in swWzdGeneralHoleTypes_e
- `StandardIndex` (System.Int32): Standard property as defined in swWzdHoleStandards_e
- `FastenerTypeIndex` (System.Int32): Screw type as defined in swWzdHoleStandardFastenerTypes_e
- `SSize` (System.String): Size of the hole
- `EndType` (System.Int16): End type as defined in swEndConditions_e
- `Diameter` (System.Double): Diameter of the hole in meters
- `Depth` (System.Double): Depth of the hole in meters
- `Value1` (System.Double): Hole-related parameter
- `Value2` (System.Double): Hole-related parameter
- `Value3` (System.Double): Hole-related parameter
- `Value4` (System.Double): Hole-related parameter
- `Value5` (System.Double): Hole-related parameter
- `Value6` (System.Double): Hole-related parameter
- `Value7` (System.Double): Hole-related parameter
- `Value8` (System.Double): Hole-related parameter
- `Value9` (System.Double): Hole-related parameter
- `Value10` (System.Double): Hole-related parameter
- `Value11` (System.Double): Hole-related parameter
- `Value12` (System.Double): Hole-related parameter
- `ThreadClass` (System.String):

  One of the following thread classes:
  - 1B
  - 2B
  - 3B

  Applies to ANSI inch standard only
- `RevDir` (System.Boolean): True to reverse the direction of the hole, false to not (see Remarks)
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies
- `UseAutoSelect` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies the feature affects
- `AssemblyFeatureScope` (System.Boolean): True if the assembly feature only affects selected bodies in the assembly, false if the assembly feature affects all bodies in the assembly
- `AutoSelectComponents` (System.Boolean): True to auto-select all affected components, false to only use the selected components
- `PropagateFeatureToParts` (System.Boolean): True to propagate the assembly feature to the components, false to not

## Return Value

Feature

## Remarks

To add a hole at multiple locations, preselect the sketch points and do not specify any selection marks.

Before creating a hole using a reference plane and IFeatureManager::HoleWizard4, determine the value of the RevDir parameter as follows:
- If the material is on one side of the reference plane, then RevDir is false.
- If the material is on both sides of the reference plane, then compare the distances between the reference plane and the material on both sides. If the distance between the reference plane and the material along its normal direction is bigger, then RevDir is true; otherwise, RevDir is false.

You can also use IModelDoc2::RayIntersections and IModelDoc2::GetRayIntersectionsPoints to find out if the material is on one side or both sides and to compare the distances.

The screw fit is defined as swWzdHoleScrewClearanceTypes_e and only used if a hole diameter is not specified; default value is NORMAL_FIT. The drill angle defaults to 118°, if not specified. Input angles are in radians; input values are in meters.

Parameters for this method:
- The FastenerTypeIndex parameter has to match the standard and be valid for that hole type, or an error occurs.
- The SSize parameter must be a valid size for fastener type, or an error occurs.
- The Value1 through Value12 parameters are different for each type of hole. The possible values are as follows, organized by hole type. SOLIDWORKS ignores parameters set to -1.

### Counterbore Holes

Head clearance - Added to either the input counterbore depth or the counterbore depth in the standard.

Parameters for all counterbore holes:
  1. CounterBore Diameter
  2. CounterBore Depth
  3. HeadClearance
  4. Screw Fit
  5. Drill Angle
  6. Near Csink Diameter
  7. Near Csink Angle
  8. Bot Csink Diameter
  9. Bot Csink Angle
  10. Far Csink Diameter
  11. Far Csink Angle
  12. Offset

### Countersink Holes

Head clearance type - Value from swWzdHoleCounterSinkHeadClearanceTypes_e, which represents how to add the head clearance values to the hole.

Parameters for all countersink holes:
  1. Near Csink Diameter
  2. Near Csink Angle
  3. Head Clearance
  4. Screw Fit
  5. Drill Angle
  6. Far Csink Diameter
  7. Far Csink Angle
  8. Offset
  9. Head Clearance Type

### Regular Holes

Parameters for all holes:
  1. Screw Fit
  2. Drill Angle
  3. Near Csink Diameter
  4. Near Csink Angle
  5. Far Csink Diameter
  6. Far Csink Angle
  7. Offset

### Pipe Tapped Holes

Tap Drill Depth - Depth can be set up as a ratio from the standard thread depth or the input thread depth. If the user does specify a tap drill depth, then the calculation from the thread depth is replaced with the specified depth.

Cosmetic Thread Type - Defaults to swCosmeticThreadNone from swWzdHoleCosmeticThreadTypes_e.

Near countersink angle - Can be calculated from standard data as a default.

Parameters for all ptap holes:
  1. Thread Depth
  2. Near Csink Diameter
  3. Near Csink Angle
  4. Far Csink Diameter
  5. Far Csink Angle
  6. Drill Angle
  7. Cosmetic Thread Type
  8. Offset

### Tap Holes

Tap Drill Depth - If the user specifies a tap drill depth, then SOLIDWORKS always uses this depth. Tap drill depths can be calculated:
  1. For helicoil holes: Tap drill depth is calculated based on a constant * tap drill diameter + allowance for tap type (bottoming or plug).
  2. For tapped holes: Tap drill depth is calculated from the thread length + advance + allowance for tap type (bottoming or plug).

Thread Depth If the user specifies thread depth, then SOLIDWORKS always uses this depth. Tap drill depths can be calculated:
  1. For helicoil holes: Thread depth is calculated based on a constant (determined by hole type i.e. Insert = 1.0 * diameter) + thread depth from the standard * thread major diameter.
  2. For tapped holes: based on 2 * thread diameter.

Cosmetic Thread Type - Specified as defined in swWzdHoleCosmeticThreadTypes_e.

Hcoil Tap Type - Defaults to swTapTypePlug as defined in swWzdHoleHcoilTapTypes_e; used only for the helicoil standard holes.

Thread end condition - Defaults to swEndThreadTypeBLIND as defined in swWzdHoleThreadEndCondition_e.

Parameters for all ptap holes:
  1. Tap drill diameter
  2. Tap drill depth
  3. Thread Depth
  4. Near Csink Diameter
  5. Near Csink Angle
  6. Far Csink Diameter
  7. Far Csink Angle
  8. Drill Angle
  9. Cosmetic Thread Type
  10. Thread End Condition
  11. Helicoil Tap Type
  12. Offset

### Legacy Holes

For legacy types of holes StandardIndex, FastenerTypeIndex, and SSize are not relevant and SOLIDWORKS ignores them.

The sequence of parameters 6 to 19 for different types of legacy holes is as follows:

Simple

  1. Diameter
  2. Depth
  3. Sketch ID

Tapered

  1. Minor Diameter
  2. Depth
  3. Sketch ID
  4. Major Diameter

Counterbored

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Bore Diameter
  5. C-Bore Depth

Countersunk

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Sink Angle
  5. C-Sink Diameter

Counterdrilled

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Drill Diameter
  5. C-Drill Depth
  6. C-Drill Angle

Simple Drilled

  1. Diameter
  2. Depth
  3. Sketch ID
  4. Drill Angle

Tapered Drilled

  1. Minor Diameter
  2. Depth
  3. Sketch ID
  4. Major Diameter
  5. Drill Angle

C-Bored Drilled

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Bore Diameter
  5. C-Bore Depth
  6. Drill Angle

C-Sunk Drilled

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Sink Diameter
  5. C-Sink Angle
  6. Drill Angle

C-Drilled Drilled

  1. Diameter
  2. Depth
  3. Sketch ID
  4. C-Drill Diameter
  5. C-Drill Depth
  6. Drill Angle
  7. C-Drill Angle

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
