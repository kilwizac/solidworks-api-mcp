---
type: method
interface: IModeler
member: IImprintingFacesCount2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IModeler.IImprintingFacesCount2

Gets the number of imprinted edges and vertices in the model.

## Signature

```csharp
System.Boolean IImprintingFacesCount2(System.Int32 NTargetFaces, ref Face2 TargetFaceArray, System.Int32 NToolFaces, ref Face2 ToolFaceArray, System.Int32 Options, out System.Int32 NTargetEdges, out System.Int32 NtoolEdges, out System.Int32 NtargetVertices, out System.Int32 ToolVertices)
```

## Parameters

- `NTargetFaces` (System.Int32): Number of faces in the target body
- `TargetFaceArray` (Face2): Array of the faces that describe the target body
- `NToolFaces` (System.Int32): Number of faces in the tool body
- `ToolFaceArray` (Face2): Array of the faces that describe the tool body
- `Options` (System.Int32): Options for this operation as defined in swImprintingFacesOpts_e
- `NTargetEdges` (System.Int32): Number of edges returned from this operation
- `NtoolEdges` (System.Int32): Number of tool edges returned from this operation
- `NtargetVertices` (System.Int32): Number of target vertices returned from this operation
- `ToolVertices` (System.Int32): Number of tool vertices returned from this operation

## Return Value

True if the operation is successful, false if not

## Remarks

Call this method before calling IModeler::IImprintingFaces.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.ImprintingFaces`
