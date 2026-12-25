---
type: property
interface: IBeltChainFeatureData
member: FlipSides
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBeltChainFeatureData.FlipSides

Gets and sets whether to flip the belt to the other side of each pulley.

## Signature

```csharp
System.Object FlipSides {get; set;}
```

## Return Value

Array of booleans; true to flip pulley sides, false to not

## Remarks

The array maps one-to-one with the arrays of IBeltChainFeatureData::PulleyComponents and IBeltChainFeatureData::PulleyDiameters.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
