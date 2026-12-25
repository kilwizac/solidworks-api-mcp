---
type: property
interface: IConvertSolidFeatureData
member: OverrideSheetThickness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.OverrideSheetThickness

Gets or sets whether to override the gauge thickness for this convert solid feature.

## Signature

```csharp
System.Boolean OverrideSheetThickness {get; set;}
```

## Return Value

True to override the gauge thickness, false to not

## Remarks

This property is related to the gauge table only. This property is valid only before calling IFeatureManager::CreateFeature to create a new sheet metal feature.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3
