---
type: method
interface: IFeatureManager
member: InsertFilletBeadFeature2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IFeatureManager.InsertFilletBeadFeature2

Inserts a fillet weld bead feature and also fills the gap between the pre-selected part bodies, if any.

## Signature

```csharp
Feature InsertFilletBeadFeature2(System.Int16 Type1, System.Double Size1, System.Double Length1, System.Int16 PenetrationType1, System.Double PenetrationValue1, System.Double Pitch, System.Int16 Type2, System.Double Size2, System.Double Length2, System.Int16 PenetrationType2, System.Double PenetrationValue2, System.Int32 Flag, System.Int32 EdgeNum1, System.Object DeSelEdge1, System.Int32 EdgeNum2, System.Object DeSelEdge2)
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

## Return Value

Feature

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IEndCapFeatureData`
- `IFeatureManager.InsertEndCapFeature`
- `IFeatureManager.InsertStructuralWeldment2`
- `IFeatureManager.InsertSubWeldFolder`
- `IFeatureManager.InsertWeldmentCutList`
- `IFeatureManager.InsertWeldmentFeature`
- `IFeatureManager.InsertWeldmentTrimFeature`
- `IGussetFeatureData`
- `IStructuralMemberFeatureData`
- `IWeldmentBeadFeatureData`
- `IWeldmentCutListAnnotation`
- `IWeldmentCutListFeature`
- `IWeldBead`
- `IFeatureManager.InsertFilletBeadFeature3`
