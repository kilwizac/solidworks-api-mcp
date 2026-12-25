---
type: property
interface: IBaseFlangeFeatureData
member: OverrideDefaultSheetMetalParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.OverrideDefaultSheetMetalParameters

Gets or sets whether to override the default sheet metal parameters for this sheet metal base flange feature.

## Signature

```csharp
System.Boolean OverrideDefaultSheetMetalParameters {get; set;}
```

## Return Value

True to override the default values, false to not

## Remarks

This property is valid only when creating the base flange in a non-sheet-metal part.

If this property is:
- True, then IBaseFlangeFeatureData::Thickness and IBaseFlangeFeatureData::BendRadius get and set user-defined values.
- False, then IBaseFlangeFeatureData::Thickness and IBaseFlangeFeatureData::BendRadius are invalid setters; those properties only get default values.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
