---
type: method
interface: ICompositeCurveFeatureData
member: SetEntitiesToJoin
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ICompositeCurveFeatureData.SetEntitiesToJoin

Sets the entities to join to create this composite curve.

## Signature

```csharp
void SetEntitiesToJoin(System.Object EntVar)
```

## Parameters

- `EntVar` (System.Object): Array of entities (see Remarks)

## Remarks

The entities can be edges, reference curves other than composite curves, projection curves, and sketch entities.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICompositeCurveFeatureData.ISetEntitiesToJoin`
