---
type: method
interface: IFeatureManager
member: InsertGussetFeature2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertGussetFeature2

Inserts a gusset feature for the specified faces.

## Signature

```csharp
Feature InsertGussetFeature2(System.Double Depth, System.Int16 DirType, System.Int16 LocType, System.Boolean BIsProfile, System.Double ProfileD1, System.Double ProfileD2, System.Double ProfileD3, System.Double ProfileAngle, System.Double ProfileD4, System.Boolean BOffset, System.Double DProfileOffset, System.Int32 CrvIndex, System.Boolean BReverseDir, System.Boolean BReverseFace, System.Boolean BUseLenDim, System.Object Faces)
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
- `Faces` (System.Object): Array of faces that form the bases of this gusset feature

## Return Value

IFeature

## Remarks

Instead of using this method, you can:
1. Select two faces in the graphics area that are the supporting legs of this gusset.
2. Call IFeatureManager::InsertGussetFeature3.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Weldment Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VB.htm)
- [Insert Weldment Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VBNET.htm)
- [Insert Weldment Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_CSharp.htm)

## See Also

- `IGussetFeatureData`
