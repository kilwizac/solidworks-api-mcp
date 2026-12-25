---
type: method
interface: ITessellation
member: IGetFaceFacetsCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# ITessellation.IGetFaceFacetsCount2

Gets the number of facets corresponding to a face.

## Signature

```csharp
System.Int32 IGetFaceFacetsCount2(Face2 FaceObj)
```

## Parameters

- `FaceObj` (Face2): Face on which to count the facets

## Return Value

Number of facets

## Remarks

This method caches the raw facet data after determining the number of facets. A subsequent call to ITessellation::IGetFaceFacets2 does not have to fetch the facet data again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ITessellation.GetFaceFacets`
