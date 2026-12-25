---
type: method
interface: ITessellation
member: GetEdgeFins
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetEdgeFins

Gets all of the fin IDs corresponding to a edge.

## Signature

```csharp
System.Object GetEdgeFins(System.Object EdgeDisp)
```

## Parameters

- `EdgeDisp` (System.Object): IEdge object

## Return Value

Array of long or integer values describing the unique fin ID of every fin shared by this edge

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.IGetEdgeFins`
