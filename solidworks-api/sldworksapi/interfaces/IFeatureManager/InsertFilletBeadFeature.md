---
type: method
interface: IFeatureManager
member: InsertFilletBeadFeature
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertFilletBeadFeature

Obsolete. Superseded by IFeatureManager::InsertFilletBeadFeature2.

## Signature

```csharp
Feature InsertFilletBeadFeature(System.Int16 Type1, System.Double Size1, System.Double Length1, System.Double Pitch, System.Int16 Type2, System.Double Size2, System.Double Length2, System.Int32 Flag, System.Int32 EdgeNum1, System.Object DeSelEdge1, System.Int32 EdgeNum2, System.Object DeSelEdge2)
```

## Parameters

- `Type1` (System.Int16):

  First side:
  - 0 = Full length
  - 1 = Intermittent
  - 2 = Staggered
- `Size1` (System.Double): Size of fillet on first side
- `Length1` (System.Double): Length of fillet on first side
- `Pitch` (System.Double): Pitch, if Intermittent or Staggered on both sides
- `Type2` (System.Int16):

  Second side:
  - 0= Full length
  - 1 = Intermittent
  - 2= Staggered
- `Size2` (System.Double): Size of fillet on second side
- `Length2` (System.Double): Length of fillet on second side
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

Pointer to the IFeature object

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IWeldmentBeadFeatureData`
