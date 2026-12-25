---
type: method
interface: IFace2
member: GetSilhoutteEdgesVB
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetSilhoutteEdgesVB

Gets the silhouette edges.

## Signature

```csharp
System.Object GetSilhoutteEdgesVB(System.Double Xroot, System.Double Yroot, System.Double Zroot, System.Double Xnormal, System.Double Ynormal, System.Double Znormal)
```

## Parameters

- `Xroot` (System.Double): X component of the root point
- `Yroot` (System.Double): Y component of the root point
- `Zroot` (System.Double): Z component of the root point
- `Xnormal` (System.Double): X component of the direction vector
- `Ynormal` (System.Double): Y component of the direction vector
- `Znormal` (System.Double): Z component of the direction vector

## Return Value

Array of edges

## Remarks

The return array has two elements for each edge: the first is the silhouette edge and the second is unused. To iterate through the edges, an application needs to step through every second element.

The returned edges are transient and cannot be selected.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetSilhoutteEdges`
- `IFace2.IGetSilhoutteEdgeCount`
- `IModelDoc2.InsertSplitLineSil`
