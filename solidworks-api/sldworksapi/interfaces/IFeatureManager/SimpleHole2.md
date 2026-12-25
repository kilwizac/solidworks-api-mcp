---
type: method
interface: IFeatureManager
member: SimpleHole2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.SimpleHole2

Inserts a simple hole feature.

## Signature

```csharp
Feature SimpleHole2(System.Double Dia, System.Boolean Sd, System.Boolean Flip, System.Boolean Dir, System.Int32 T1, System.Int32 T2, System.Double D1, System.Double D2, System.Boolean Dchk1, System.Boolean Dchk2, System.Boolean Ddir1, System.Boolean Ddir2, System.Double Dang1, System.Double Dang2, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Boolean TranslateSurface1, System.Boolean TranslateSurface2, System.Boolean UseFeatScope, System.Boolean UseAutoSelect, System.Boolean AssemblyFeatureScope, System.Boolean AutoSelectComponents, System.Boolean PropagateFeatureToParts)
```

## Parameters

- `Dia` (System.Double): Hole diameter
- `Sd` (System.Boolean): True for single-ended, false for double-ended
- `Flip` (System.Boolean): True to flip the direction to cut, false to not
- `Dir` (System.Boolean): True to flip direction to extrude, false to not
- `T1` (System.Int32): Termination type for first end as defined in swEndConditions_e
- `T2` (System.Int32): Termination type for second end as defined in swEndConditions_e
- `D1` (System.Double): Depth of extrusion for first end in meters
- `D2` (System.Double): Depth of extrusion for second end in meters
- `Dchk1` (System.Boolean): True allows draft angle in first direction, false does not allow drafting
- `Dchk2` (System.Boolean): True allows draft angle in second direction, false does not allow drafting
- `Ddir1` (System.Boolean): For first draft angle to be inward use true, for draft angle outward use false
- `Ddir2` (System.Boolean): For second draft angle to be inward use true, for draft angle outward use false
- `Dang1` (System.Double): Draft angle for first end
- `Dang2` (System.Double): Draft angle for second end
- `OffsetReverse1` (System.Boolean): If you chose to offset the first end condition from another face or plane, then true specifies offset in direction away from the sketch, false specifies offset from the face or plane in a direction toward the sketch
- `OffsetReverse2` (System.Boolean): If you chose to offset the second end condition from another face or plane, then true specifies offset in direction away from the sketch, false specifies offset from the face or plane in a direction toward the sketch
- `TranslateSurface1` (System.Boolean): True to use an offset relative to the surface or the plane selected, false to use a true offset
- `TranslateSurface2` (System.Boolean): True to use an offset relative to the surface or the plane selected, false to use a true offset
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies
- `UseAutoSelect` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies the feature affects
- `AssemblyFeatureScope` (System.Boolean): True if the assembly feature only affects selected components in the assembly, false if the assembly feature affects all components in the assembly
- `AutoSelectComponents` (System.Boolean): True to auto-select all affected components, false to not (use the selected components only)
- `PropagateFeatureToParts` (System.Boolean): True to propagate the assembly feature to the components in the model that it affects, false to not

## Return Value

Feature

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert Sketch Text and Hole (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_VB.htm)
- [Insert Sketch Text and Hole (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_VBNET.htm)
- [Insert Sketch Text and Hole (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_CSharp.htm)

## See Also

- `ISimpleHoleFeatureData2`
