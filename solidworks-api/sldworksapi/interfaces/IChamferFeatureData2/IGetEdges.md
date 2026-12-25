---
type: method
interface: IChamferFeatureData2
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.IGetEdges

Gets the edges to which a chamfer is applied.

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

Call IChamferFeatureData2::GetEdgeCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.ISetEdges`
- `IChamferFeatureData2.Edges`
