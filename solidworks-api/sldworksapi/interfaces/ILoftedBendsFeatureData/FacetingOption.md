---
type: property
interface: ILoftedBendsFeatureData
member: FacetingOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ILoftedBendsFeatureData.FacetingOption

Gets or sets how facets are created in this lofted bend feature.

## Signature

```csharp
System.Int32 FacetingOption {get; set;}
```

## Return Value

Faceting option as defined in swLoftedBendFacetOptions_e

## Remarks

This property is valid only if ILoftedBendsFeatureData::FormedMethod is false.

After setting this property, set ILoftedBendsFeatureData::FacetValue.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ILoftedBendsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ILoftedBendsFeatureData.html)

## See Also

- `ILoftedBendsFeatureData.ReferToEndPoint`
