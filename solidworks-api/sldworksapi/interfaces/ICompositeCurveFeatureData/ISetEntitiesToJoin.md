---
type: method
interface: ICompositeCurveFeatureData
member: ISetEntitiesToJoin
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ICompositeCurveFeatureData.ISetEntitiesToJoin

Sets the entities to join to create this composite curve.

## Signature

```csharp
void ISetEntitiesToJoin(System.Int32 Count, ref System.Object Ents)
```

## Parameters

- `Count` (System.Int32): Number of entities
- `Ents` (System.Object):

  in-process, unmanaged C++: Pointer to an array of entities (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

The entities can be edges, reference curves other than composite curves, projection curves, and sketch entities.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICompositeCurveFeatureData.SetEntitiesToJoin`
