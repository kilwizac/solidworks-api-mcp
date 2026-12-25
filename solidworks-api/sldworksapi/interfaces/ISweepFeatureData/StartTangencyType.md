---
type: property
interface: ISweepFeatureData
member: StartTangencyType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.StartTangencyType

Gets and sets the tangency at the start of the sweep path for this sweep feature.

## Signature

```csharp
System.Int16 StartTangencyType {get; set;}
```

## Return Value

Tangency at start of sweep path as defined in swTangencyType_e:
- swTangencyNone (default)
- swTangencyNormalToProfile

## Remarks

This property is not valid if:
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBiDirectional.

- or -

- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.EndTangencyType`
- `ISweepFeatureData.MaintainTangency`
