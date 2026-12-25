---
type: method
interface: IEdge
member: IGetTangentEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [documents, geometry]
---

# IEdge.IGetTangentEdges

Gets all of the edges tangent to this edge.

## Signature

```csharp
Edge IGetTangentEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of tangent edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IEdge::GetTangentEdgesCount before this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IEdge.GetTangentEdges`
- `IModelDoc2.SelectTangency`
