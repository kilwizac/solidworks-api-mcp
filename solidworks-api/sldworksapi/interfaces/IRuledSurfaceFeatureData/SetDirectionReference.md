---
type: method
interface: IRuledSurfaceFeatureData
member: SetDirectionReference
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IRuledSurfaceFeatureData.SetDirectionReference

Sets the direction of the extrusion for this ruled-surface feature.

## Signature

```csharp
void SetDirectionReference(System.Object Ref1, System.Object Ref2)
```

## Parameters

- `Ref1` (System.Object): First reference entity (see Remarks)
- `Ref2` (System.Object): Second reference entity (see Remarks)

## Remarks

Sometimes one reference entity can sufficiently define a direction; for example, an edge or axis. Other times, two reference entities are required to define a direction; for example, two vertices or two sketch points.

| If... | Then... |
|---|---|
| One reference entity can sufficiently define the direction | Ref2 is NULL |
| Two reference entities are required to define the direction | Both Ref1 and Ref2 are non-NULL |

Valid reference entities for type1 and type2:
- line segment
- edge
- axis
- vertex
- face
- plane
- sketch point

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.GetDirectionReference`
