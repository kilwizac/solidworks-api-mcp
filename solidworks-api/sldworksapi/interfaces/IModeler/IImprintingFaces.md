---
type: method
interface: IModeler
member: IImprintingFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# IModeler.IImprintingFaces

Imprints the specified tool faces onto the specified target faces.

## Signature

```csharp
void IImprintingFaces(out Edge TargetEdges, out Edge ToolEdges, out Vertex TargetVertices, out Vertex ToolVertices)
```

## Parameters

- `TargetEdges` (Edge): Array of target edges
- `ToolEdges` (Edge): Array of tool edges
- `TargetVertices` (Vertex): Array of target vertices
- `ToolVertices` (Vertex): Array of tool vertices

## Remarks

Call IModeler::IImprintingFacesCount2 before calling this method.

The target and tool faces must:
- belong to different bodies.
- intersect each other.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IModeler.ImprintingFaces`
