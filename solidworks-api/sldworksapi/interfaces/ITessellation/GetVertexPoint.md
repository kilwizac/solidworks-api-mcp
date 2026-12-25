---
type: method
interface: ITessellation
member: GetVertexPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetVertexPoint

Gets the X, Y and Z values that describe a tessellation vertex.

## Signature

```csharp
System.Object GetVertexPoint(System.Int32 VertexId)
```

## Parameters

- `VertexId` (System.Int32): Tessellation vertex ID of the vertex for which you want to get the X Y Z position values

## Return Value

Array of 3 doubles that describe the tessellation vertex's X, Y, and Z position

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)
- [Tessellate a Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VBNET.htm)
- [Tessellate a Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VB.htm)
