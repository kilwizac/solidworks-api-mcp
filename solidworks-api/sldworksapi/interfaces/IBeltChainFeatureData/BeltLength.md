---
type: property
interface: IBeltChainFeatureData
member: BeltLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBeltChainFeatureData.BeltLength

Gets and sets the belt length.

## Signature

```csharp
System.Double BeltLength {get; set;}
```

## Return Value

Belt length

## Remarks

This property can only be set if IBeltChainFeatureData::DrivingLength is set to true.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
