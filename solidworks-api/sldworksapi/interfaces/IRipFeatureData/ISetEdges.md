---
type: method
interface: IRipFeatureData
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# IRipFeatureData.ISetEdges

Sets the edges for this rip feature.

## Signature

```csharp
void ISetEdges(System.Int32 EdgeCount, ref System.Object EdgeArr)
```

## Parameters

- `EdgeCount` (System.Int32): Number of edges
- `EdgeArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of edges of size EdgeCount
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IRipFeatureData.GetEdgesCount`
- `IRipFeatureData.IGetEdges`
- `IRipFeatureData.Edges`
