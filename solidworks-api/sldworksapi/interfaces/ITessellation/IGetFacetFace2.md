---
type: method
interface: ITessellation
member: IGetFacetFace2
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# ITessellation.IGetFacetFace2

Gets a face that corresponds to a facet.

## Signature

```csharp
Face2 IGetFacetFace2(System.Int32 FacetId)
```

## Parameters

- `FacetId` (System.Int32): Facet ID of the facet from which you want to return the face pointer

## Return Value

Face to which this facet belongs

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ITessellation.GetFacetFace`
