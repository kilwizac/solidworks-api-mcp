---
type: method
interface: IDraftFeatureData2
member: IGetDraftedEntities
returns: Entity
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IDraftFeatureData2.IGetDraftedEntities

Gets the drafted entities (faces or edges) for this draft feature.

## Signature

```csharp
Entity IGetDraftedEntities(System.Int16 Count)
```

## Parameters

- `Count` (System.Int16): Number of entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of entities of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IDraftFeatureData2::GetDraftedEntityCount to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.GetDraftedEntities`
