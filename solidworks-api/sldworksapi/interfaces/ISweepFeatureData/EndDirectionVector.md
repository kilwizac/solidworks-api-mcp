---
type: property
interface: ISweepFeatureData
member: EndDirectionVector
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.EndDirectionVector

Obsolete. Gets or sets the direction vector in which to end this sweep feature.

## Signature

```csharp
System.Object EndDirectionVector {get; set;}
```

## Return Value

Plane, planar face, line, edge, cylinder, axis, or a pair of vertices that defines the direction

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISweepFeatureData.StartDirectionVector`
- `ISweepFeatureData.GetPathAlignmentDirectionVector`
- `ISweepFeatureData.SetPathAlignmentDirectionVector`
- `ISweepFeatureData.PathAlignmentType`
- `ISweepFeatureData.Path`
- `ISweepFeatureData.GetPathType`
