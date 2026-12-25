---
type: property
interface: ISheetMetalFeatureData
member: UseMaterialSheetMetalParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISheetMetalFeatureData.UseMaterialSheetMetalParameters

Gets or sets whether to use the properties of the material applied when creating this sheet metal feature.

## Signature

```csharp
System.Boolean UseMaterialSheetMetalParameters {get; set;}
```

## Return Value

True to use the material sheet metal parameters, false to not

## Remarks

This property is valid only when ISheetMetalFeatureData::GetUseGaugeTable returns false.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `IBaseFlangeFeatureData.Initialize`
