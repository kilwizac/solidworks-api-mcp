---
type: property
interface: IConvertSolidFeatureData
member: OverrideDefaultSheetMetalParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.OverrideDefaultSheetMetalParameters

Gets or sets whether to override the default sheet metal parameters such as sheet thickness and default bend radius for this convert solid feature.

## Signature

```csharp
System.Boolean OverrideDefaultSheetMetalParameters {get; set;}
```

## Return Value

True to override the default sheet metal parameters, false to not

## Remarks

If this property is set to true, you can set:
- IConvertSolidFeatureData::SheetThickness
- IConvertSolidFeatureData::BendRadius

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2
