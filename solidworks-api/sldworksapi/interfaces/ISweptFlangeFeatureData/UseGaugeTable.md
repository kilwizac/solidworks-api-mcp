---
type: property
interface: ISweptFlangeFeatureData
member: UseGaugeTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseGaugeTable

Gets or sets whether to use an Excel gauge table for this swept flange feature.

## Signature

```csharp
System.Boolean UseGaugeTable {get; set;}
```

## Return Value

True to use an Excel gauge table, false to not

## Remarks

This property is valid only:
- if ISweptFlangeFeatureData::UseMaterialSheetMetalParameters is false,

- and -

- when not creating the swept flange on an existing sheet metal feature.

If this property is true, then use ISweptFlangeFeatureData::GetGaugeTableParameters and ISweptFlangeFeatureData::SetGaugeTableParameters to get and set the gauge table.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)
