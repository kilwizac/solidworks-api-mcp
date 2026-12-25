---
type: method
interface: ITessellation
member: IGetEdgeFins
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.IGetEdgeFins

Gets all of the fin IDs corresponding to a edge.

## Signature

```csharp
System.Int32 IGetEdgeFins(Edge EdgeObj)
```

## Parameters

- `EdgeObj` (Edge): IEdge object

## Return Value

- in-process, unmanaged C++: Pointer to an array of long or integer values describing the unique fin ID of every fin shared by this edge

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.GetEdgeFins`
