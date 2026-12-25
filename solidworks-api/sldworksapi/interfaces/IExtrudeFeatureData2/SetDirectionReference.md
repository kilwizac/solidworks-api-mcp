---
type: method
interface: IExtrudeFeatureData2
member: SetDirectionReference
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetDirectionReference

Sets the direction of the extrusion.

## Signature

```csharp
void SetDirectionReference(System.Object Ref1, System.Object Ref2)
```

## Parameters

- `Ref1` (System.Object): First reference entity
- `Ref2` (System.Object): Second reference entity

## Remarks

Sometimes one reference entity can sufficiently define a direction; for example, an edge or axis. Other times, two reference entities are required to define a direction; for example, two vertices or two sketch points.

| If... | Then... |
|---|---|
| One reference entity can sufficiently define the direction | Ref2 is NULL |
| Two reference entities are required to define the direction | Both Ref1 and Ref2 are non-NULL |

Valid reference entities for Type1 and Type2:
- line segment
- edge
- axis
- vertex
- face
- plane
- sketch point

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IExtrudeFeatureData2.GetDirectionReference`
