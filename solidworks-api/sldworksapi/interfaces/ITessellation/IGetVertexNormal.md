---
type: method
interface: ITessellation
member: IGetVertexNormal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.IGetVertexNormal

Gets the information that describes the normal direction corresponding to vertex.

## Signature

```csharp
System.Double IGetVertexNormal(System.Int32 VertexId)
```

## Parameters

- `VertexId` (System.Int32): ID of the vertex from which you want to return the normal information

## Return Value

Array of 3 doubles describing the normal vector direction of this vertex corresponding to the face to which it belongs

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.GetVertexNormal`
