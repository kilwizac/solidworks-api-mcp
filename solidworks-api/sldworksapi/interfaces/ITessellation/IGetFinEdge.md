---
type: method
interface: ITessellation
member: IGetFinEdge
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.IGetFinEdge

Gets the edge corresponding to a fin.

## Signature

```csharp
Edge IGetFinEdge(System.Int32 FinId)
```

## Parameters

- `FinId` (System.Int32): ID of the fin from which you want to return the edge

## Return Value

Edge with which this fin is shared

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0ITessellate::GetFinEdge Method
