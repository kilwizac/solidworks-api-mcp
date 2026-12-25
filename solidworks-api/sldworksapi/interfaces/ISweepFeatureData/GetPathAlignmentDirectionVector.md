---
type: method
interface: ISweepFeatureData
member: GetPathAlignmentDirectionVector
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISweepFeatureData.GetPathAlignmentDirectionVector

Gets the direction vector of the specified type for this sweep feature.

## Signature

```csharp
System.Object GetPathAlignmentDirectionVector(out System.Int32 Type)
```

## Parameters

- `Type` (System.Int32):

  Type of direction vector as defined in swSelectType_e:
  - swSelDATAMAXES (axis)
  - swSelDATUMPLANES (plane)
  - swSelEDGES (edge)
  - swSelFACES (face)

## Return Value

Plane, planar face, line, edge, cylinder, axis, or a pair of vertices that defines the direction

## Remarks

This method is valid only if:
- ISweepFeatureData:TwistControlType is set to swTwistControlType_e.swTwistControlFollowPath.

- and -

- ISweepFeatureData::PathAlignmentType is set to swTangencyType_e.swTangencyDirectionVector.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISweepFeatureData.SetPathAlignmentDirectionVector`
- `ISweepFeatureData.PathAlignmentType`
- `ISweepFeatureData.Path`
- `ISweepFeatureData.GetPathType`
