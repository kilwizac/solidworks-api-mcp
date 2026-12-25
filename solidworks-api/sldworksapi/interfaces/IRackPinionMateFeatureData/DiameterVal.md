---
type: property
interface: IRackPinionMateFeatureData
member: DiameterVal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IRackPinionMateFeatureData.DiameterVal

Gets or sets either the pinion pitch diameter or the rack translation distance per pinion revolution.

## Signature

```csharp
System.Double DiameterVal {get; set;}
```

## Return Value

Pinion pitch diameter or rack translation distance per pinion revolution (see Remarks)

## Remarks

For each full rotation of the pinion, the rack translates a distance = (pi * pinion pitch diameter).

If IRackPinionMateFeatureData::DiameterType is set to swRackPinionMateDistanceOptions_e:
- swPinionPitchDiameter, use this property to specify the pinion pitch diameter.
- swRackTravelPerRevolution, use this property to specify the rack translation distance per revolution of the pinion.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IRackPinionMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRackPinionMateFeatureData.html)
