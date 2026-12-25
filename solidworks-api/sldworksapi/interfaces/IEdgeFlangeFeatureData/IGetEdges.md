---
type: method
interface: IEdgeFlangeFeatureData
member: IGetEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.IGetEdges

Gets the edges for this edge flange.

## Signature

```csharp
System.Object IGetEdges(System.Int32 EdgeCount)
```

## Parameters

- `EdgeCount` (System.Int32): Number of edges for this edge flange

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges for this edge flange

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IEdgeFlangeFeatureData::GetEdgeCount before calling this method to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IEdgeFlangeFeatureData.ISetEdges`
- `IEdgeFlangeFeatureData.Edges`
