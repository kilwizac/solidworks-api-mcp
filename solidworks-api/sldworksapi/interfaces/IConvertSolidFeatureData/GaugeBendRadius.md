---
type: property
interface: IConvertSolidFeatureData
member: GaugeBendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.GaugeBendRadius

Gets or sets the gauge bend radius in this convert solid feature.

## Signature

```csharp
System.Double GaugeBendRadius {get; set;}
```

## Return Value

Gauge bend radius

## Remarks

This property is related to the gauge table only. This property is valid only before calling IFeatureManager::CreateFeature to create a new sheet metal feature.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3
