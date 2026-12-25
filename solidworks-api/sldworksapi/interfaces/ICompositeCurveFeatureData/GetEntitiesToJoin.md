---
type: method
interface: ICompositeCurveFeatureData
member: GetEntitiesToJoin
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ICompositeCurveFeatureData.GetEntitiesToJoin

Gets the entities to join to create this composite curve feature.

## Signature

```csharp
System.Object GetEntitiesToJoin(out System.Object Type)
```

## Parameters

- `Type` (System.Object): Type of entity as defined in swSelectType_e

## Return Value

Array of entities (see Remarks)

## Remarks

The entities can be edges, reference curves other than composite curves, projection curves, and sketch entities.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICompositeCurveFeatureData.IGetEntitiesToJoin`
- `ICompositeCurveFeatureData.GetEntitiesToJoinCount`
