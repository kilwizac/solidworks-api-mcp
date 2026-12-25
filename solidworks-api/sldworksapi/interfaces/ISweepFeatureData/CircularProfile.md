---
type: property
interface: ISweepFeatureData
member: CircularProfile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.CircularProfile

Gets or sets whether to use a circular profile for this sweep feature.

## Signature

```csharp
System.Boolean CircularProfile {get; set;}
```

## Return Value

True to use a circular profile, false to use a sketch profile or tool body

## Remarks

If this property is set to false, call ISweepFeatureData::GetCutSweepOption to determine the type of profile.

To get or set the diameter of a circular profile, use ISweepFeatureData::CircularProfileDiameter.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetProfileType`
