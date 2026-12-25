---
type: method
interface: IFeatureManager
member: InsertGussetFeature
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertGussetFeature

Obsolete. Superseded by IFeatureManager::InsertGussetFeature3.

## Signature

```csharp
Feature InsertGussetFeature(System.Double Depth, System.Int16 DirType, System.Int16 LocType, System.Boolean BIsProfile, System.Double ProfileD1, System.Double ProfileD2, System.Double ProfileD3, System.Double ProfileAngle, System.Double ProfileD4, System.Boolean BOffset, System.Double DProfileOffset, System.Int32 CrvIndex, System.Boolean BReverseDir, System.Boolean BReverseFace, System.Boolean BUseLenDim)
```

## Parameters

- `Depth` (System.Double): Depth of the gusset
- `DirType` (System.Int16):

  Direction in which to extrude the gusset:
  - 0 = left side
  - 1 = center
  - 2 = right side
- `LocType` (System.Int16):

  Location of the reference plane for the sketch of the gusset:
  - 0 = start point
  - 1 = midpoint
  - 2 = end point
- `BIsProfile` (System.Boolean): True to use a polygon profile, false to use a triangle
- `ProfileD1` (System.Double): Length for Direction 1
- `ProfileD2` (System.Double): Length for Direction 2
- `ProfileD3` (System.Double): Length for Direction 3
- `ProfileAngle` (System.Double): Value for profile angle
- `ProfileD4` (System.Double): Length for Direction 4
- `BOffset` (System.Boolean): True to offset the reference plane for the sketch, false to not
- `DProfileOffset` (System.Double): Value by which to offset the reference plane for the sketch
- `CrvIndex` (System.Int32): Index of the edge to use if multiple intersecting edges exist
- `BReverseDir` (System.Boolean): If BOffset set to true, then true to reverse direction, false to not
- `BReverseFace` (System.Boolean):

  Reverse ProfileD1 and ProfileD2 if triangle profile

  - or -

  Reverse ProfileD1 and ProfileD2 and reverse ProfileD3 and ProfileD4 if polygon profile
- `BUseLenDim` (System.Boolean): True to use ProfileD4, false to use ProfileAngle

## Return Value

Pointer to the newly created IFeature object

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IGussetFeatureData`
- `IFeatureManager.InsertGussetFeature2`
