---
type: property
interface: IRackPinionMateFeatureData
member: DiameterType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IRackPinionMateFeatureData.DiameterType

Gets or sets the type of diameter to set.

## Signature

```csharp
System.Int32 DiameterType {get; set;}
```

## Return Value

Type of diameter to set as defined in swRackPinionMateDistanceOptions_e

## Remarks

For each full rotation of the pinion, the rack translates a distance = (pi * pinion pitch diameter). Use this property to set either the pinion pitch diameter or the rack translation distance per pinion revolution.

If this property is set to swRackPinionMateDistanceOptions_e:
- swPinionPitchDiameter, then set IRackPinionMateFeatureData::DiameterVal with the pinion pitch diameter.
- swRackTravelPerRevolution, then set IRackPinionMateFeatureData::DiameterVal with the rack translation distance per revolution of the pinion.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IRackPinionMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRackPinionMateFeatureData.html)
