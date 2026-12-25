---
type: method
interface: ISimpleFilletFeatureData2
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.IGetEdges

Gets the edges on which to put a simple radius fillet.

## Signature

```csharp
Edge IGetEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISimpleFilletFeatureData2::GetEdgeCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetEdges`
- `ISimpleFilletFeatureData2.Edges`
