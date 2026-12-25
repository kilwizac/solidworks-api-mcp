---
type: property
interface: IEdgeFlangeFeatureData
member: Edges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.Edges

Gets the edges for this edge flange.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object Edges {get; set;}
```

## Return Value

Array of edges for this edge flange (see Remarks)

## Remarks

Use IEdgeFlangeFeatureData::AddEdges and IEdgeFlangeFeatureData::RemoveEdges to add or remove edges from an edge flange.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IEdgeFlangeFeatureData.GetEdgeCount`
- `IEdgeFlangeFeatureData.IGetEdges`
- `IEdgeFlangeFeatureData.ISetEdges`
