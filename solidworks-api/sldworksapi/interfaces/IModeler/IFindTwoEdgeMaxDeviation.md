---
type: method
interface: IModeler
member: IFindTwoEdgeMaxDeviation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents, geometry]
---

# IModeler.IFindTwoEdgeMaxDeviation

Finds the maximum distance between two edges.

## Signature

```csharp
System.Double IFindTwoEdgeMaxDeviation(Edge PEdge1, Edge PEdge2)
```

## Parameters

- `PEdge1` (Edge): First edge
- `PEdge2` (Edge): Second edge

## Return Value

Maximum distance between the two edges

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IModeler.FindTwoEdgeMaxDeviation`
