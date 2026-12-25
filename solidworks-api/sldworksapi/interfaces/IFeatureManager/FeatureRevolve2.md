---
type: method
interface: IFeatureManager
member: FeatureRevolve2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
---

# IFeatureManager.FeatureRevolve2

Creates a base-, boss-, or cut-revolve feature.

## Signature

```csharp
Feature FeatureRevolve2(System.Boolean SingleDir, System.Boolean IsSolid, System.Boolean IsThin, System.Boolean IsCut, System.Boolean ReverseDir, System.Boolean BothDirectionUpToSameEntity, System.Int32 Dir1Type, System.Int32 Dir2Type, System.Double Dir1Angle, System.Double Dir2Angle, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Double OffsetDistance1, System.Double OffsetDistance2, System.Int32 ThinType, System.Double ThinThickness1, System.Double ThinThickness2, System.Boolean Merge, System.Boolean UseFeatScope, System.Boolean UseAutoSelect)
```

## Parameters

- `SingleDir` (System.Boolean): True if the revolve is in one direction, false if in two directions (see Remarks)
- `IsSolid` (System.Boolean): True if this is a solid revolve feature, false if not
- `IsThin` (System.Boolean): True if this is a thin revolve feature, false if not
- `IsCut` (System.Boolean): True if this is a cut revolve feature, false if not
- `ReverseDir` (System.Boolean): True reverses the angle of the revolution, false does not; only applies if Dir1Type is not swEndConditions_e.swEndCondMidPlane
- `BothDirectionUpToSameEntity` (System.Boolean): True if the revolve is up to the same entity in both directions, false if not; only applies if SingleDir is false and Dir1Type and Dir2Type are swEndConditions_e.swEndCondUpToVertex, swEndConditions_e.swEndCondUpToSurface, or swEndConditions_e.swEndCondOffsetFromSurface) (see Remarks)
- `Dir1Type` (System.Int32): Revolve end condition as defined in swEndConditions_e
- `Dir2Type` (System.Int32): Revolve end condition in direction 2; as defined in swEndConditions_e and only applies if Dir1Type is not swEndConditions_e.swEndCondMidPlane
- `Dir1Angle` (System.Double): Angle in radians of revolution in direction 1; only applies if Dir1Type is swEndConditions_e.swEndCondBlind
- `Dir2Angle` (System.Double): Angle in radians of revolution in direction 2; only applies if Dir2Type is swEndConditions_e.swEndCondBlind
- `OffsetReverse1` (System.Boolean): True to reverse the offset direction in direction 1, false to not; only applies if Dir1Type is swEndConditions_e.swEndCondOffsetFromSurface
- `OffsetReverse2` (System.Boolean): True to reverse the offset direction in direction 2, false to not; only applies if Dir2Type is swEndConditions_e.swEndCondOffsetFromSurface
- `OffsetDistance1` (System.Double): Offset distance in direction 1; only applies if Dir1Type is swEndConditions_e.swEndCondOffsetFromSurface
- `OffsetDistance2` (System.Double): Offset distance in direction 2; only applies if Dir2Type is swEndConditions_e.swEndCondOffsetFromSurface
- `ThinType` (System.Int32): Type and direction as defined in swThinWallType_e
- `ThinThickness1` (System.Double): Wall thickness in direction 1 (if ThinType is swThinWallType_e.swThinWallMidPlane, (ThinThickness1)/2 is used for each direction)
- `ThinThickness2` (System.Double): Wall thickness in direction 2 (only applies if ThinType is swThinWallType_e.swThinWallTwoDirection)
- `Merge` (System.Boolean): True to merge the results into a multi-body part, false to not
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies (see Remarks)
- `UseAutoSelect` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies or components that the feature affects (see Remarks)

## Return Value

Feature

## Remarks

Before calling this method, call IModelDocExtension::SelectByID2 to select:
- the sketch to revolve, using Mark = 0.
- the axis of revolution, using Mark = 4 or 16.
- the up-to surface, up-to vertex, or offset-from surface, using Mark = 32.
- one or more affected bodies or components (only if UseFeatScope is set to true and UseAutoSel is set to false), using Mark = 1 for each.

If SingleDir is false and the revolve is up to or offset from the same entity in both directions, select the entity once and set BothDirectionUpToSameEntity to true. If you select the same entity for each direction, the second selection negates the first, and the revolve feature is not created.

NOTE: This method provides more functionality, i.e., additional end conditions, than the now obsolete IFeatureManager::FeatureRevolveCut2, IFeatureManager::FeatureRevolveThin, and IFeatureManager::FeatureRevolveThinCut.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Revolve Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VB.htm)
- [Create Revolve Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VBNET.htm)
- [Create Revolve Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_CSharp.htm)
- [Create Thin Feature Revolve in Two Directions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Thin_Feature_Revolve_in_Two_Directions_Example_VB.htm)
- [Create Thin Feature Revolve in Two Directions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Thin_Feature_Revolve_in_Two_Directions_Example_VBNET.htm)
- [Create Thin Feature Revolve in Two Directions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Thin_Feature_Revolve_in_Two_Directions_Example_CSharp.htm)
- [Create 360-degree Revolve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_360-degree_Revolve_Feature_Example_VB.htm)
- [Create 360-degree Revolve Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_360-degree_Revolve_Feature_Example_VBNET.htm)
- [Create 360-degree Revolve Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_360-degree_Revolve_Feature_Example_CSharp.htm)

## See Also

- `IRevolveFeatureData2`
