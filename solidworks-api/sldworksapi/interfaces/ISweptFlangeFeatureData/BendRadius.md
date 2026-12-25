---
type: property
interface: ISweptFlangeFeatureData
member: BendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.BendRadius

Gets or sets the bend radius of this swept flange feature.

## Signature

```csharp
System.Double BendRadius {get; set;}
```

## Return Value

Bend radius

## Remarks

The setter of this property is valid only if ISweptFlangeFeatureData::OverrideDefaultSheetMetalParameters is true.

This property gets a:

- Default bend radius if:
  - ISweptFlangeFeatureData::UseDefaultRadius is true,
  - and -
  - ISweptFlangeFeatureData::OverrideDefaultSheetMetalParameters is false.

- Custom bend radius if:
  - ISweptFlangeFeatureData::UseDefaultRadius is false,
  - and -
  - ISweptFlangeFeatureData::OverrideDefaultSheetMetalParameters is true.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
