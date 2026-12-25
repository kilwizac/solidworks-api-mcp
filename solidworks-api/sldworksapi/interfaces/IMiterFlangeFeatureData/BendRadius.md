---
type: property
interface: IMiterFlangeFeatureData
member: BendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# IMiterFlangeFeatureData.BendRadius

Gets or sets the bend radius for this miter flange feature.

## Signature

```csharp
System.Double BendRadius {get; set;}
```

## Return Value

Bend radius in meters

## Remarks

This property is only used when IMiterFlangeFeatureData::UseDefaultBendRadius is True.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IMiterFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IMiterFlangeFeatureData.html)
