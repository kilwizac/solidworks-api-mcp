---
type: method
interface: ITessellation
member: IGetFaceFacets2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# ITessellation.IGetFaceFacets2

Gets the facets IDs that correspond to a face.

## Signature

```csharp
System.Int32 IGetFaceFacets2(Face2 FaceObj)
```

## Parameters

- `FaceObj` (Face2): Face from which you want to return the corresponding facet IDs

## Return Value

- in-process, unmanaged C++: Pointer to an array of longs or integers that describe the facet IDs that correspond to the face

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

ITessellation::NeedFaceFacetMap must be set to true to return results.

Before calling this method, call ITessellation::IGetFaceFacetsCount2 to fetch the raw facet data. ITessellation::IGetFaceFacets2 clears the cache of raw facet data.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ITessellation.GetFaceFacets`
