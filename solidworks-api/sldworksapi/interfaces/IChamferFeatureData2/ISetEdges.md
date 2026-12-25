---
type: method
interface: IChamferFeatureData2
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.ISetEdges

Sets the edges to which a chamfer is applied.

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

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.IGetEdges`
- `IChamferFeatureData2.Edges`
