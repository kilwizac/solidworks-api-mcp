---
type: method
interface: ISweepFeatureData
member: SetPathAlignmentDirectionVector
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISweepFeatureData.SetPathAlignmentDirectionVector

Sets the direction vector for path alignment in this sweep feature.

## Signature

```csharp
void SetPathAlignmentDirectionVector(System.Object Dir)
```

## Parameters

- `Dir` (System.Object): Plane, planar face, line, edge, cylinder, axis, or a pair of vertices that defines the direction

## Remarks

This method is valid only if:
- ISweepFeatureData:TwistControlType is set to swTwistControlType_e.swTwistControlFollowPath.

- and -

- ISweepFeatureData::PathAlignmentType is set to swTangencyType_e.swTangencyDirectionVector.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISweepFeatureData.GetPathAlignmentDirectionVector`
- `ISweepFeatureData.Path`
- `ISweepFeatureData.GetPathType`
