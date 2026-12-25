---
type: method
interface: ITessellation
member: IGetVertexPoint
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.IGetVertexPoint

Gets the X, Y and Z values that describe a tessellation vertex.

## Signature

```csharp
System.Double IGetVertexPoint(System.Int32 VertexId)
```

## Parameters

- `VertexId` (System.Int32): Tessellation vertex ID of the vertex for which you want to get the X Y Z position values

## Return Value

Array of 3 doubles that describe the tessellation vertex's X, Y, and Z position

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.GetVertexParams`
