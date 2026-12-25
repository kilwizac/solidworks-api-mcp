---
type: method
interface: ITessellation
member: GetFacetFins
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetFacetFins

Gets all of the fin IDs of the fins that border this facet.

## Signature

```csharp
System.Object GetFacetFins(System.Int32 FacetId)
```

## Parameters

- `FacetId` (System.Int32): ID of the facet to use to return the fin IDs

## Return Value

Array of long or integer values that describe the fin IDs

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)
- [Tessellate a Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VBNET.htm)
- [Tessellate a Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VB.htm)

## See Also

- `ITessellation.IGetFacetFins`
- `ITessellation.IGetFacetFinsCount`
