---
type: property
interface: IConvertSolidFeatureData
member: GaugeThickness
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.GaugeThickness

See ConvertSolidFeatureData::GaugeTableFile.

## Signature

```csharp
System.String GaugeThickness {get; set;}
```

## Return Value

Gauge thickness

## Remarks

This property is related to the gauge table only. This property is valid only before calling IFeatureManager::CreateFeature to create a new sheet metal feature.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3
