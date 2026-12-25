---
type: method
interface: IFeatureManager
member: InsertNetBlend
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.InsertNetBlend

Obsolete. Superseded by IFeatureManager::InsertNetBlend2.

## Signature

```csharp
Feature InsertNetBlend(System.Int16 Type, System.Int16 NCurvesDir1, System.Int16 NCurvesDir2, System.Boolean HasCenterline, System.Double TessTolFactor, System.Boolean WantsSolid, System.Boolean MergeBody, System.Boolean FeatureScope, System.Boolean AutoSelect, System.Boolean Thin, System.Double Thickness1, System.Double Thickness2, System.Boolean ReverseThickness, System.Int16 ThinSolidType, System.Boolean UseSharedThickness, System.Boolean CapEnds, System.Double EndThickness, System.Boolean AutoFillet, System.Double FilletRadius, System.Boolean ForceNonRational)
```

## Parameters

- `Type` (System.Int16):

  - 0 = Base
  - 1 = Boss
  - 2 = Surface
  - 3 = Cut
- `NCurvesDir1` (System.Int16): Number of curves in Direction 1
- `NCurvesDir2` (System.Int16): Number of curves in Direction 2
- `HasCenterline` (System.Boolean): True if a centerline exists, false if not
- `TessTolFactor` (System.Double): Factor to control the number of intermediate sections used for loft with centerline; default value is 1.0; the greater the value, the more intermediate sections created
- `WantsSolid` (System.Boolean): True to create a solid body, false to create a surface body; only valid when Type = 0, 1, or 3
- `MergeBody` (System.Boolean): True merges the results in a multibody part, false does not
- `FeatureScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies
- `AutoSelect` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies the feature affects
- `Thin` (System.Boolean): True if this feature is a thin body, false if not
- `Thickness1` (System.Double): Thickness value for the first direction
- `Thickness2` (System.Double): Thickness value for the second direction
- `ReverseThickness` (System.Boolean): True to reverse the thickness, false to not
- `ThinSolidType` (System.Int16): Thin wall type as defined in swThinWallType_e
- `UseSharedThickness` (System.Boolean): True to use shared thickness, false to not
- `CapEnds` (System.Boolean): True to cap the ends, false to not
- `EndThickness` (System.Double): End cap thickness
- `AutoFillet` (System.Boolean): True to fillet the corners automatically, false to not
- `FilletRadius` (System.Double): Fillet radius when AutoFillet is true
- `ForceNonRational` (System.Boolean): True to force the resulting surface to be non-rational, false to not

## Return Value

Feature

## Remarks

Boundary feature

Use IModelDocExtension::SelectByID2 to select the entities for a boundary feature or boundary surface feature. The following table contains valid selection marks for this method and these features.

| Feature | Selection marks |
|---|---|
| Boundary | Sketch curves: Direction 1: 8193, 16385, 24577; Direction 2: 8194, 16386, 24578; Faces: Direction 1: 8193, 16385, 24577; Direction 2: 8194, 16386, 24578; Other sketch entities (3D sketch (Unknown/SELOBJGROUP): Direction 1: 12289, 24577; Direction 2: 16386, 28674 |
| Boundary surface | Sketch curves: Direction 1: 1; Direction 2: 2 |

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert Boundary Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Surface_Feature_Example_VB.htm)
- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IFeatureManager.SetNetBlendCurveData`
- `IFeatureManager.SetNetBlendDirectionData`
- `IBoundaryBossFeatureData`
