---
type: method
interface: IModeler
member: FindTwoEdgeMaxDeviation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents, geometry]
---

# IModeler.FindTwoEdgeMaxDeviation

Finds the maximum distance between two edges.

## Signature

```csharp
System.Double FindTwoEdgeMaxDeviation(System.Object LpEdge1, System.Object LpEdge2)
```

## Parameters

- `LpEdge1` (System.Object): First edge
- `LpEdge2` (System.Object): Second edge

## Return Value

Maximum distance between the two edges

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IModeler.IFindTwoEdgeMaxDeviation`
