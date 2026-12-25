---
type: property
interface: ITessellation
member: MinFacetWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
readonly: false
---

# ITessellation.MinFacetWidth

Gets or sets the minimum facet width for this tessellation.

## Signature

```csharp
System.Double MinFacetWidth {get; set;}
```

## Return Value

Minimum tessellation width

## Remarks

The default value for the underlying modeler is used when tessellating.

## Availability

SolidWork s2001Plus FCS, Revision Number 10.0

## See Also

- `ITessellation.MaxFacetWidth`
