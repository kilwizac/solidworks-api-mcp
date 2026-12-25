---
type: method
interface: IEdge
member: GetCoEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# IEdge.GetCoEdges

Gets the coedges that reference this edge.

## Signature

```csharp
System.Object GetCoEdges()
```

## Return Value

Array of coedges that reference the edge

## Remarks

Call this method for body-related edges, not reference curve or sketch edges.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Select Loop of Edges (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Loop_of_Edges_Example_VB_.htm)
- [Select Tangent Edges Via Iteration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Tangent_Edges_Example_VB.htm)
