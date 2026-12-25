---
type: property
interface: IBeltChainFeatureData
member: PulleyComponents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBeltChainFeatureData.PulleyComponents

Gets and sets the components in this belt/chain assembly feature.

## Signature

```csharp
System.Object PulleyComponents {get; set;}
```

## Return Value

Array of pulley members, e.g., cylindrical faces, axes, wheels, gears

## Remarks

The array maps one-to-one with the arrays of IBeltChainFeatureData::FlipSides and IBeltChainFeatureData::PulleyDiameters.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
