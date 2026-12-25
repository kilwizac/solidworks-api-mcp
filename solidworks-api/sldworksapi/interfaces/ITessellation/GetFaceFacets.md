---
type: method
interface: ITessellation
member: GetFaceFacets
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetFaceFacets

Gets the facets IDs that correspond to a SOLIDWORKS face.

## Signature

```csharp
System.Object GetFaceFacets(System.Object Facedisp)
```

## Parameters

- `Facedisp` (System.Object): Face from which to return the corresponding facet IDs

## Return Value

Array of longs or integers (see Long vs. Integer) that describe the facet IDs that correspond to the face

## Remarks

ITessellation::NeedFaceFacetMap must be set to true to return results.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)
- [Tessellate a Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VBNET.htm)
- [Tessellate a Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VB.htm)

## See Also

- `ITessellation.IGetFaceFacets2`
- `ITessellation.IGetFaceFacetsCount2`
