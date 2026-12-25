---
type: property
interface: IConvertSolidFeatureData
member: ReliefRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.ReliefRatio

Gets or sets the bend relief ratio for this convert solid feature.

## Signature

```csharp
System.Double ReliefRatio {get; set;}
```

## Return Value

0.05 <= Relief ratio <= 2.0

## Remarks

The setter of this property is valid only if:

IConvertSolidFeatureData::OverrideDefaultAutoReliefParameters is true

- and -

ReliefType is Rectangular or Obround.

Relief ratio = d / part thickness,

where:

d = the width of the relief cut and the depth by which it extends past the bend region

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [IConvertSolidFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConvertSolidFeatureData.html)
