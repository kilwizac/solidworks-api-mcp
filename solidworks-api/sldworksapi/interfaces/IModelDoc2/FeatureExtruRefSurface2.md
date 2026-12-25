---
type: method
interface: IModelDoc2
member: FeatureExtruRefSurface2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.FeatureExtruRefSurface2

Obsolete. Superseded by IFeatureManager::FeatureExtruRefSurface.

## Signature

```csharp
void FeatureExtruRefSurface2(System.Boolean Sd, System.Boolean Flip, System.Boolean Dir, System.Int32 T1, System.Int32 T2, System.Double D1, System.Double D2, System.Boolean Dchk1, System.Boolean Dchk2, System.Boolean Ddir1, System.Boolean Ddir2, System.Double Dang1, System.Double Dang2, System.Boolean OffsetReverse1, System.Boolean OffsetReverse2, System.Boolean TranslateSurface1, System.Boolean TranslateSurface2)
```

## Parameters

- `Sd` (System.Boolean): True for single-ended, false for double-ended
- `Flip` (System.Boolean): True to flip the direction to cut, false to not
- `Dir` (System.Boolean): True to flip direction to extrude, false to not
- `T1` (System.Int32): Termination type for first end as defined in swEndConditions_e
- `T2` (System.Int32): Termination type for second end as defined in swEndConditions_e
- `D1` (System.Double): Depth of extrusion for first end in meters
- `D2` (System.Double): Depth of extrusion for second end in meters
- `Dchk1` (System.Boolean): True allows draft angle in first direction, false does not allow drafting
- `Dchk2` (System.Boolean): True allows draft angle in second direction, false does not allow drafting
- `Ddir1` (System.Boolean): For first draft angle to be inward use True, for draft angle outward use false
- `Ddir2` (System.Boolean): For second draft angle to be inward use True, for draft angle outward use false
- `Dang1` (System.Double): Draft angle for first end
- `Dang2` (System.Double): Draft angle for second end
- `OffsetReverse1` (System.Boolean): If you chose to offset the first end condition from another face or plane than True would specify offset in direction away from the sketch and false would specify offset from the face or plane in a direction toward the sketch
- `OffsetReverse2` (System.Boolean): If you chose to offset the second end condition from another face or plane than True would specify offset in direction away from the sketch and false would specify offset from the face or plane in a direction toward the sketch
- `TranslateSurface1` (System.Boolean): If you choose swEndcondOffsetFromSurface as the termination type for the first end, then True specifies that the end of the extrusion is a translation of the reference surface, false specifies to use a true offset
- `TranslateSurface2` (System.Boolean): If you choose swEndcondOffsetFromSurface as the termination type for the second end, then True specifies that the end of the extrusion is a translation of the reference surface, false specifies to use a true offset

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
