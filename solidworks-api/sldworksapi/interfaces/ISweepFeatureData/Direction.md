---
type: property
interface: ISweepFeatureData
member: Direction
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.Direction

Gets or sets the direction type of this sweep feature.

## Signature

```csharp
System.Int32 Direction {get; set;}
```

## Return Value

Sweep path direction type as defined in swSweepDirection_e; -1 if not valid

## Remarks

This property is valid only if the profile is a sketch profile, and the sweep path extends through both sides of the sketch profile.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)
