---
type: property
interface: IBeltChainFeatureData
member: DrivingLength
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBeltChainFeatureData.DrivingLength

Gets and sets whether belt length can be changed.

## Signature

```csharp
System.Boolean DrivingLength {get; set;}
```

## Return Value

True to allow belt length changes, false to not

## Remarks

If this property is true, then use IBeltChainFeatureData::BeltLength to set the belt length. Pulley positions adjust if at least one pulley has an appropriate degree of freedom.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
