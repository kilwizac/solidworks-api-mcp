---
type: method
interface: IEdge
member: GetTangentEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [documents, geometry]
---

# IEdge.GetTangentEdgesCount

Gets the number of edges tangent to this edge.

## Signature

```csharp
System.Int32 GetTangentEdgesCount()
```

## Return Value

Number of tangent edges

## Remarks

Call this method before calling IEdge::IGetTangentEdges.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IEdge.GetTangentEdges`
