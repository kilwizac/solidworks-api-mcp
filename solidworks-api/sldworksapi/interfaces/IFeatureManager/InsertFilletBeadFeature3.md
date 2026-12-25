---
type: method
interface: IFeatureManager
member: InsertFilletBeadFeature3
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertFilletBeadFeature3

Inserts fillet weld bead features for the specified face sets.

## Signature

```csharp
Feature InsertFilletBeadFeature3(System.Int16 Type1, System.Double Size1, System.Double Length1, System.Int16 PenetrationType1, System.Double PenetrationValue1, System.Double Pitch, System.Int16 Type2, System.Double Size2, System.Double Length2, System.Int16 PenetrationType2, System.Double PenetrationValue2, System.Int32 Flag, System.Int32 EdgeNum1, System.Object DeSelEdge1, System.Int32 EdgeNum2, System.Object DeSelEdge2, System.Object FaceSet1, System.Object FaceSet2)
```

## Parameters

- `Type1` (System.Int16):

  First side:
  - 0 = Full length
  - 1 = Intermittent
  - 2 = Staggered
- `Size1` (System.Double): Size of fillet on first side
- `Length1` (System.Double): Length of fillet on first side
- `PenetrationType1` (System.Int16):

  First side:
  - 0 = Full penetration
  - 1 = Partial penetration
  - 2 = No penetration
- `PenetrationValue1` (System.Double): If penetrationType1 is set to 1 (Partial penetration), then set its value
- `Pitch` (System.Double): Pitch, if Intermittent or Staggered on both sides
- `Type2` (System.Int16):

  Second side:
  - 0= Full length
  - 1 = Intermittent
  - 2= Staggered
- `Size2` (System.Double): Size of fillet on second side
- `Length2` (System.Double): Length of fillet on second side
- `PenetrationType2` (System.Int16):

  Second side:
  - 0 = Full penetration
  - 1 = Partial penetration
  - 2 = No penetration
- `PenetrationValue2` (System.Double): If penetrationType2 is set to 1 (Partial penetration), then set its value
- `Flag` (System.Int32):

  - 0 = One-sided and no tangent propagation
  - 1 = Two-sided
  - 2 = Tangent propagation
  - 3 = Two-sided and tangent propagation
- `EdgeNum1` (System.Int32): Number of intersecting edges on first side
- `DeSelEdge1` (System.Object): Array indicating if intersecting edges are selected (0) or deselected (1) on first side
- `EdgeNum2` (System.Int32): Number of intersecting edges on second side
- `DeSelEdge2` (System.Object): Array indicating if intersecting edges are selected (0) or deselected (1) on second side
- `FaceSet1` (System.Object): Array of side 1 faces whose intersecting edges get fillet beads
- `FaceSet2` (System.Object): Array of side 2 faces whose intersecting edges get fillet beads

## Return Value

Feature

## Remarks

This interface specifies two face arrays, one for each side of a part feature. The fillet bead is applied to the edges where each face intersects for each array specified.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Weldment Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VB.htm)
- [Insert Weldment Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VBNET.htm)
- [Insert Weldment Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_CSharp.htm)

## See Also

- `IWeldmentBeadFeatureData`
- `IFeatureManager.InsertFilletBeadFeature2`
