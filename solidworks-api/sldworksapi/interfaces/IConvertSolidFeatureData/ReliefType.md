---
type: property
interface: IConvertSolidFeatureData
member: ReliefType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.ReliefType

Gets or sets the bend relief type in this convert solid feature.

## Signature

```csharp
System.Int32 ReliefType {get; set;}
```

## Return Value

Bend relief type as defined by swSheetMetalAutoReliefTypes_e

## Remarks

The setter of this property is valid only if IConvertSolidFeatureData::OverrideDefaultAutoReliefParameters is true.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [IConvertSolidFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConvertSolidFeatureData.html)
