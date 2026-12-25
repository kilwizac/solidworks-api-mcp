---
type: method
interface: ITessellation
member: GetFinVertices
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ITessellation.GetFinVertices

Gets the IDs of the two vertices that correspond to a fin.

## Signature

```csharp
System.Object GetFinVertices(System.Int32 FinId)
```

## Parameters

- `FinId` (System.Int32): Fin ID of the fin from which you want to return the vertices IDs

## Return Value

Array of two longs or two integers (see Long vs. Integer) describing the vertices IDs of a fin

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)
- [Tessellate a Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VBNET.htm)
- [Tessellate a Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VB.htm)

## See Also

- `ITessellation.IGetFinVertices`
