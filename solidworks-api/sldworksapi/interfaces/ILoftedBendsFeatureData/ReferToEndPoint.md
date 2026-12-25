---
type: property
interface: ILoftedBendsFeatureData
member: ReferToEndPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ILoftedBendsFeatureData.ReferToEndPoint

Gets or sets whether to calculate facet transitions using theoretical vertexes.

## Signature

```csharp
System.Boolean ReferToEndPoint {get; set;}
```

## Return Value

True to calculate facet transitions using theoretical vertexes, false to calculate them using the smallest possible arcs that avoid interference between bend areas

## Remarks

This property is valid only if ILoftedBendsFeatureData::FormedMethod is false.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ILoftedBendsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ILoftedBendsFeatureData.html)

## See Also

- `ILoftedBendsFeatureData.FacetingOption`
- `ILoftedBendsFeatureData.FacetValue`
- `ILoftedBendsFeatureData.FormedMethod`
