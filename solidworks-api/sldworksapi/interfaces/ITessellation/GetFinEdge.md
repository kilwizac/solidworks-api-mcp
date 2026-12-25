---
type: method
interface: ITessellation
member: GetFinEdge
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetFinEdge

Gets the edge corresponding to a fin.

## Signature

```csharp
System.Object GetFinEdge(System.Int32 FinId)
```

## Parameters

- `FinId` (System.Int32): ID of the fin from which you want to return the edge

## Return Value

Edge with which this fin is shared

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.IGetFinEdge`
