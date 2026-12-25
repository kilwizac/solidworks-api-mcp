---
type: property
interface: ISweptFlangeFeatureData
member: UseMaterialSheetMetalParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseMaterialSheetMetalParameters

Gets or sets whether to use the material sheet metal parameters in this swept flange feature.

## Signature

```csharp
System.Boolean UseMaterialSheetMetalParameters {get; set;}
```

## Return Value

True to use the material sheet metal parameters, false to not

## Remarks

This property is valid only:
- when not creating the swept flange on an existing sheet metal feature,

- and -

- when ISweptFlangeFeatureData::UseGaugeTable is false.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
