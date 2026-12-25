---
type: property
interface: ILoftedBendsFeatureData
member: FacetValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ILoftedBendsFeatureData.FacetValue

Gets or sets the value corresponding to ILoftedBendsFeatureData::FacetingOption.

## Signature

```csharp
System.Double FacetValue {get; set;}
```

## Return Value

Faceting option value

## Remarks

This property is valid only if ILoftedBendsFeatureData::FormedMethod is false.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ILoftedBendsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ILoftedBendsFeatureData.html)

## See Also

- `ILoftedBendsFeatureData.ReferToEndPoint`
