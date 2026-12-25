---
type: method
interface: ITessellation
member: GetFacetFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ITessellation.GetFacetFace

Gets a face that corresponds to a facet.

## Signature

```csharp
System.Object GetFacetFace(System.Int32 FacetId)
```

## Parameters

- `FacetId` (System.Int32): Facet ID of the facet from which to return the face

## Return Value

Face to which that this facet belongs

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.IGetFacetFace2`
