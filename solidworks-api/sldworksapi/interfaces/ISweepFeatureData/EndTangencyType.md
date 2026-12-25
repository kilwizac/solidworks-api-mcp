---
type: property
interface: ISweepFeatureData
member: EndTangencyType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.EndTangencyType

Gets or sets tangency at the end of the sweep path of this sweep feature.

## Signature

```csharp
System.Int16 EndTangencyType {get; set;}
```

## Return Value

Tangency at end of sweep path as defined in swTangencyType_e:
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

- `ISweepFeatureData.StartTangencyType`
- `ISweepFeatureData.MaintainTangency`
