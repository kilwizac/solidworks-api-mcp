---
type: property
interface: IBaseFlangeFeatureData
member: ReliefType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# IBaseFlangeFeatureData.ReliefType

Gets the bend relief type for this base flange feature.

## Signature

```csharp
System.Int32 ReliefType {get;}
```

## Return Value

Bend relief type as defined by swSheetMetalReliefTypes_e

## Remarks

The relief type is set during the initialization of this base flange and cannot be changed.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
