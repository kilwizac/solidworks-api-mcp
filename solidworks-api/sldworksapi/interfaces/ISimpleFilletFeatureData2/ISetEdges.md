---
type: method
interface: ISimpleFilletFeatureData2
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.ISetEdges

Sets the edges on which to create a simple radius fillet.

## Signature

```csharp
void ISetEdges(System.Int32 Count, ref Edge EdgeList)
```

## Parameters

- `Count` (System.Int32): Number of edges
- `EdgeList` (Edge):

  - in-process, unmanaged C++: Pointer to an array of edges of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.IGetEdges`
- `ISimpleFilletFeatureData2.GetEdgeCount`
- `ISimpleFilletFeatureData2.Edges`
