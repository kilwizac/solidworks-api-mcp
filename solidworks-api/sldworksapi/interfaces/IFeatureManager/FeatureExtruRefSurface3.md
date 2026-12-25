---
type: method
interface: IFeatureManager
member: FeatureExtruRefSurface3
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# IFeatureManager.FeatureExtruRefSurface3

Inserts an extruded surface.

## Signature

```csharp
void FeatureExtruRefSurface3(System.Boolean Sd, System.Boolean Dir, System.Int32 StartCond, System.Double OffsetVal, System.Int32 T1, System.Int32 T2, System.Double D1, System.Double D2, System.Boolean Dchk1, System.Boolean Dchk2, System.Boolean Ddir1, System.Boolean Ddir2, System.Double Dang1, System.Double Dang2, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Boolean TranslateSurface1, System.Boolean TranslateSurface2, System.Boolean CapEnd1, System.Boolean CapEnd2, System.Boolean DeleteOriginalFace, System.Boolean KnitResult)
```

## Parameters

- `Sd` (System.Boolean): True for single-ended, false for double-ended
- `Dir` (System.Boolean): True to reverse the direction of the extrude, false to not
- `StartCond` (System.Int32): Start condition as defined in swStartConditions_e
- `OffsetVal` (System.Double): Offset value
- `T1` (System.Int32): Termination type for first end as defined in swEndConditions_e
- `T2` (System.Int32): Termination type for second end as defined in swEndConditions_e (valid only if Sd = false)
- `D1` (System.Double): Depth of extrusion for first end in meters
- `D2` (System.Double): Depth of extrusion for second end in meters (valid only if Sd = false)
- `Dchk1` (System.Boolean): True allows draft angle in first direction, false does not allow drafting
- `Dchk2` (System.Boolean): True allows draft angle in second direction, false does not allow drafting (valid only if Sd = false)
- `Ddir1` (System.Boolean): True for first draft angle to be outward, false for first draft angle to be inward
- `Ddir2` (System.Boolean): True for second draft angle to be outward, false for second draft angle to be inward (valid only if Sd = false)
- `Dang1` (System.Double): Draft angle for first end
- `Dang2` (System.Double): Draft angle for second end (valid only if Sd = false)
- `OffsetReverse1` (System.Boolean): If you choose to offset the first end condition from another face or plane, then true specifies the offset from the face or plane in a direction away from the sketch, and false specifies the offset in a direction toward the sketch
- `OffsetReverse2` (System.Boolean): If you choose to offset the second end condition from another face or plane, then true specifies the offset from the face or plane in a direction away from the sketch, and false specifies the offset in a direction toward the sketch (valid only if Sd = false)
- `TranslateSurface1` (System.Boolean): If you specified T1 as swEndConditions_e.swEndCondOffsetFromSurface, then true specifies that the end of the extrusion is a translation of the reference surface, and false specifies to use a true offset
- `TranslateSurface2` (System.Boolean): If you specified T2 as swEndConditions_e.swEndCondOffsetFromSurface, then true specifies that the end of the extrusion is a translation of the reference surface, and false specifies to use a true offset (valid only if Sd = false)
- `CapEnd1` (System.Boolean): True to cap first end, false to not
- `CapEnd2` (System.Boolean): True to cap second end, false to not (valid only if Sd = false)
- `DeleteOriginalFace` (System.Boolean): True to delete original faces, false to not (valid only if Sd = true)
- `KnitResult` (System.Boolean): True to knit the extrusion result, false to not (valid only if Sd = true and DeleteOriginalFace = true)

## Remarks

Before calling this method, select the entities for the extruded surface using IModelDocExtension::SelectByID2.

| Entity | Mark |
|---|---|
| Base; 2D or 3D sketch; Sketch segments; Single planar face; Multiple co-planar faces | 0; 0 or 4; 0; 0 for first planar face and 256 for all other co-planar faces |
| Direction edge | 16 |
| Start condition entity | 32 |
| End condition entity | 1 |

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Insert Extruded Surface (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Extruded_Reference_Surface_Example_CSharp.htm)
- [Insert Extruded Surface (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Extruded_Reference_Surface_Example_VBNET.htm)
- [Insert Extruded Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Extruded_Reference_Surface_Example_VB.htm)

## See Also

- `ISurfExtrudeFeatureData`
