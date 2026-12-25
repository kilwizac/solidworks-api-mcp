---
type: property
interface: IConvertSolidFeatureData
member: OverrideDefaultAutoReliefParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.OverrideDefaultAutoReliefParameters

Gets or sets whether to override the default sheet metal auto relief parameters such as relief type and relief ratio for this convert solid feature.

## Signature

```csharp
System.Boolean OverrideDefaultAutoReliefParameters {get; set;}
```

## Return Value

True to override the default sheet metal auto relief parameters, false to not

## Remarks

If this property is set to true, you can set:
- IConvertSolidFeatureData::ReliefRatio
- IConvertSolidFeatureData::ReliefType

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2
