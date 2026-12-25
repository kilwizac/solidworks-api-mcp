---
type: method
interface: IFeatureManager
member: FeatureExtruRefSurface2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2012 SP0
categories: [features]
---

# IFeatureManager.FeatureExtruRefSurface2

Obsolete. Superseded by IFeatureManager::FeatureExtruRefSurface3.

## Signature

```csharp
void FeatureExtruRefSurface2(System.Boolean Sd, System.Boolean Flip, System.Boolean Dir, System.Int32 T1, System.Int32 T2, System.Double D1, System.Double D2, System.Boolean Dchk1, System.Boolean Dchk2, System.Boolean Ddir1, System.Boolean Ddir2, System.Double Dang1, System.Double Dang2, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Boolean TranslateSurface1, System.Boolean TranslateSurface2, System.Boolean CapEnd1, System.Boolean CapEnd2, System.Boolean DeleteOriginalFace, System.Boolean KnitResult)
```

## Parameters

- `Sd` (System.Boolean): True for single-ended, false for double-ended
- `Flip` (System.Boolean): Not used
- `Dir` (System.Boolean): True to reverse the direction of the extrude, false to not
- `T1` (System.Int32): Termination type for first end as defined in swEndConditions_e
- `T2` (System.Int32): Termination type for second end as defined in swEndConditions_e
- `D1` (System.Double): Depth of extrusion for first end in meters
- `D2` (System.Double): Depth of extrusion for second end in meters
- `Dchk1` (System.Boolean): True allows draft angle in first direction, false does not allow drafting
- `Dchk2` (System.Boolean): True allows draft angle in second direction, false does not allow drafting
- `Ddir1` (System.Boolean): True for first draft angle to be outward, false for first draft angle to be inward
- `Ddir2` (System.Boolean): True for second draft angle to be outward, false for second draft angle to be inward
- `Dang1` (System.Double): Draft angle for first end
- `Dang2` (System.Double): Draft angle for second end
- `OffsetReverse1` (System.Boolean): If you choose to offset the first end condition from another face or plane, then true specifies the offset from the face or plane in a direction away from the sketch, and false specifies the offset in a direction toward the sketch
- `OffsetReverse2` (System.Boolean): If you choose to offset the second end condition from another face or plane, then true specifies the offset from the face or plane in a direction away from the sketch, and false specifies the offset in a direction toward the sketch
- `TranslateSurface1` (System.Boolean): If you specified T1 as swEndConditions_e.swEndCondOffsetFromSurface, then true specifies that the end of the extrusion is a translation of the reference surface, and false specifies to use a true offset
- `TranslateSurface2` (System.Boolean): If you specified T2 as swEndConditions_e.swEndCondOffsetFromSurface, then true specifies that the end of the extrusion is a translation of the reference surface, and false specifies to use a true offset
- `CapEnd1` (System.Boolean): True to cap first end, false to not
- `CapEnd2` (System.Boolean): True to cap second end, false to not
- `DeleteOriginalFace` (System.Boolean): True to delete original faces, false to not (see Remarks)
- `KnitResult` (System.Boolean): True to knit the extrusion result, false to not (see Remarks)

## Remarks

Before calling this method:
- Select the base of the extrusion surface:
  - Sketch; call IModelDocExtension::SelectByID2 with selection mark 0.
  - Sketch segments; call IModelDocExtension::SelectByID2 with selection mark 0 or 4.
  - Single planar face; call IModelDocExtension::SelectByID2 with selection mark 0.
  - Multiple co-planar faces; call IModelDocExtension::SelectByID2 with selection mark 0 for the first planar face and selection mark 256 for other co-planar faces.
- Select the entity reference for the direction of the extrusion by calling IModelDocExtension::SelectByID2 with selection mark 16. If no entity is selected, the direction of extrusion is normal to the selected extrusion surface.

DeleteOriginalFace and KnitResult are ignored if the extrusion is in two directions.

KnitResult is ignored if DeleteOriginalFace is false.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Create Trimmed Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_CSharp.htm)
- [Create Trimmed Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_VBNET.htm)
- [Create Trimmed Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_VB.htm)

## See Also

- `ISurfExtrudeFeatureData`
