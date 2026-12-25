---
type: method
interface: IEdgeFlangeFeatureData
member: GetEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.GetEdgeCount

Gets the number of edges for this edge flange.

## Signature

```csharp
System.Int32 GetEdgeCount()
```

## Return Value

Number of edges for this edge flange

## Remarks

Call this method before calling IEdgeFlangeFeatureData::IGetEdges to determine the size of the array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IEdgeFlangeFeatureData.ISetEdges`
- `IEdgeFlangeFeatureData.Edges`
