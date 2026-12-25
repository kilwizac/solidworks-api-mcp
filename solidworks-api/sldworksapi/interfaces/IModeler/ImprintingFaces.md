---
type: method
interface: IModeler
member: ImprintingFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# IModeler.ImprintingFaces

Imprints the specified tool faces onto the specified target faces.

## Signature

```csharp
System.Boolean ImprintingFaces(System.Object TargetFaceArray, System.Object ToolFaceArray, System.Int32 Options, out System.Object TargetEdges, out System.Object ToolEdges, out System.Object TargetVertices, out System.Object ToolVertices)
```

## Parameters

- `TargetFaceArray` (System.Object): Array of faces that describe the target body
- `ToolFaceArray` (System.Object): Array of faces that describe the tool body
- `Options` (System.Int32): Options for this operation as defined in swImprintingFacesOpts_e
- `TargetEdges` (System.Object): Array target edges
- `ToolEdges` (System.Object): Array of tool edges
- `TargetVertices` (System.Object): Array of target vertices
- `ToolVertices` (System.Object): Array of tool vertices

## Return Value

True if the operation was successful, false if not

## Remarks

The target and tool faces must:
- belong to different bodies.
- intersect each other.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IModeler.IImprintingFaces`
- `IModeler.IImprintingFacesCount2`
