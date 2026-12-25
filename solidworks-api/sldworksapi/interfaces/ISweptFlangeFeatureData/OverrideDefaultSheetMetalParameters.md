---
type: property
interface: ISweptFlangeFeatureData
member: OverrideDefaultSheetMetalParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.OverrideDefaultSheetMetalParameters

Gets or sets whether to override the default sheet metal parameters for this swept flange feature.

## Signature

```csharp
System.Boolean OverrideDefaultSheetMetalParameters {get; set;}
```

## Return Value

True to override the default values, false to not

## Remarks

This property is valid only when creating the swept flange in a non-sheet-metal part.

If this property is:
- True, then ISweptFlangeFeatureData::Thickness and ISweptFlangeFeatureData::BendRadius get and set user-defined values.
- False, then ISweptFlangeFeatureData::Thickness and ISweptFlangeFeatureData::BendRadius are invalid as setters and get only default values.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
