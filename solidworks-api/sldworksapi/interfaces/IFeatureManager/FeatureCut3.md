---
type: method
interface: IFeatureManager
member: FeatureCut3
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2009 SP4
categories: [features]
---

# IFeatureManager.FeatureCut3

Obsolete. Superseded by IFeatureManager::FeatureCut4.

## Signature

```csharp
Feature FeatureCut3(System.Boolean Sd, System.Boolean Flip, System.Boolean Dir, System.Int32 T1, System.Int32 T2, System.Double D1, System.Double D2, System.Boolean Dchk1, System.Boolean Dchk2, System.Boolean Ddir1, System.Boolean Ddir2, System.Double Dang1, System.Double Dang2, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Boolean TranslateSurface1, System.Boolean TranslateSurface2, System.Boolean NormalCut, System.Boolean UseFeatScope, System.Boolean UseAutoSelect, System.Boolean AssemblyFeatureScope, System.Boolean AutoSelectComponents, System.Boolean PropagateFeatureToParts, System.Int32 T0, System.Double StartOffset, System.Boolean FlipStartOffset)
```

## Parameters

- `Sd` (System.Boolean): True for single-ended, false for doubled-ended
- `Flip` (System.Boolean): Flip side to cut; true if you want to remove material outside of the profile, false if not
- `Dir` (System.Boolean): Reverse direction; true if you want Direction 1 to be opposite of the default direction (see Remarks)
- `T1` (System.Int32): Termination type for first end as defined in swEndConditions_e
- `T2` (System.Int32): Termination type for second end as defined in swEndConditions_e
- `D1` (System.Double): Depth of extrusion for first end in meters
- `D2` (System.Double): Depth of extrusion for second end in meters
- `Dchk1` (System.Boolean): True allows draft angle in first direction, false does not allow drafting
- `Dchk2` (System.Boolean): True allows draft angle in second direction, false does not allow drafting
- `Ddir1` (System.Boolean): True for first draft angle to be inward, false to be outward
- `Ddir2` (System.Boolean): True for second draft angle to be inward, false be outward
- `Dang1` (System.Double): Draft angle for first end
- `Dang2` (System.Double): Draft angle for second end
- `OffsetReverse1` (System.Boolean): If you chose to offset the first end condition from another face or plane, then true specifies offset in direction away from the sketch, false specifies offset from the face or plane in a direction toward the sketch
- `OffsetReverse2` (System.Boolean): If you chose to offset the second end condition from another face or plane, then true specifies offset in direction away from the sketch, false specifies offset from the face or plane in a direction toward the sketch
- `TranslateSurface1` (System.Boolean): When you choose swEndcondOffsetFromSurface as the termination type for the first end, then true specifies that the end of the extrusion is a translation of the reference surface, false specifies to use a true offset
- `TranslateSurface2` (System.Boolean): When you choose swEndcondOffsetFromSurface as the termination type for the second end, then true specifies that the end of the extrusion is a translation of the reference surface, false specifies to use a true offset
- `NormalCut` (System.Boolean): True ensures that the cut is created normal to the sheet metal thickness, false does not (this argument applies only to sheet metal parts, use false for non-sheet metal parts)
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies or components, false if the feature affects all bodies or components
- `UseAutoSelect` (System.Boolean): True to automatically select all bodies or components and have the feature affect those bodies or components, false to select the bodies or components the feature affects (see Remarks)
- `AssemblyFeatureScope` (System.Boolean): True if the assembly feature only affects selected components in the assembly, false if the assembly feature affects all components in the assembly
- `AutoSelectComponents` (System.Boolean): True to auto-select all affected components, false to not (use the selected components only)
- `PropagateFeatureToParts` (System.Boolean): True to propagate the assembly feature to the components in the model that it affects, false to not
- `T0` (System.Int32): Start conditions as defined in swStartConditions_e
- `StartOffset` (System.Double): If T0 is swStartOffset, then specify an offset value
- `FlipStartOffset` (System.Boolean): If T0 is swStartOffset, then true to flip direction of cut, false to not

## Return Value

Feature

## Remarks

The default direction for cut operations is opposite the sketch normal. The default direction for boss operations is along the sketch normal. Setting the direction arguments to true reverse the default direction. For double-ended extrusions, Direction 2 is always opposite to Direction 1.

The default sketch normal is the same as the face or plane normal where the sketch was placed. To determine this normal vector, see IFace2::Normal and IRefPlane::Transform, respectively.

When UseAutoSelect is false, the user must select the bodies that the feature will affect.

When using cut or cavity features that result in multiple bodies, you cannot select to keep all of the resulting bodies or one or more selected bodies.

## Availability

SOLIDWORKS 2009 SP4, Revision Number 17.4

## Examples

- [Insert Cut Extrude (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_Extrude_Example_CSharp.htm)
- [Insert Cut Extrude (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_Extrude_Example_VBNET.htm)
- [Insert Cut Extrude (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cut_Extrude_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2`
- `IFeatureManager.FeatureCutThin2`
- `IFeatureManager.FeatureCutThicken`
