---
type: property
interface: IBaseFlangeFeatureData
member: BendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.BendRadius

Gets or sets the bend radius of this bend flange feature.

## Signature

```csharp
System.Double BendRadius {get; set;}
```

## Return Value

Value of the bend radius

## Remarks

The setter of this property is valid only if IBaseFlangeFeatureData::OverrideDefaultSheetMetalParameters is true and IBaseFlangeFeatureData::UseMaterialSheetMetalParameters is false.

This property gets a:

- Default bend radius if:
- IBaseFlangeFeatureData::UseMaterialSheetMetalParameters is true,

- and -

- IBaseFlangeFeatureData:: OverrideDefaultSheetMetalParameters is false.

- Custom bend radius if:
- IBaseFlangeFeatureData::UseDefaultRadius is false,

- and -

- IBaseFlangeFeatureData:: OverrideDefaultSheetMetalParameters is true.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBaseFlangeFeatureData.html)
