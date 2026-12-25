---
type: method
interface: ISimpleHoleFeatureData2
member: GetDirectionReference
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [features]
---

# ISimpleHoleFeatureData2.GetDirectionReference

Gets the direction of the cut extrude for this simple hole feature.

## Signature

```csharp
System.Int32 GetDirectionReference(out System.Object Ref1, out System.Int32 Type1, out System.Object Ref2, out System.Int32 Type2)
```

## Parameters

- `Ref1` (System.Object): First reference entity (see Remarks)
- `Type1` (System.Int32): Type of reference entity as defined by swSelectType_e
- `Ref2` (System.Object): Second reference entity (see Remarks)
- `Type2` (System.Int32): Type of reference entity as defined by swSelectType_e

## Return Value

Number of reference entities used to define the direction of this hole feature

## Remarks

Sometimes one reference entity defines a direction; for example, an edge or axis. Other times, two reference entities define a direction; for example, two vertices or two sketch points.

| If... | Then... |
|---|---|
| One reference entity defined the direction | Ref2 is NULL and the return value is 1 |
| Two reference entities defined the direction | Both Ref1 and Ref2 are non-NULL and return value is 2 |

Valid reference entities for Ref1 and Ref2:
- line segment
- edge
- axis
- vertex
- face
- plane
- sketch point

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12.1

## See Also

- `ISimpleHoleFeatureData2.SetDirectionReference`
- `ISimpleHoleFeatureData2.ReverseDirection`
