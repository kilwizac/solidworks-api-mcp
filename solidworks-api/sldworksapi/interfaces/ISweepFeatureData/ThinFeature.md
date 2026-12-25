---
type: property
interface: ISweepFeatureData
member: ThinFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.ThinFeature

Gets or sets whether to make this sweep feature a thin-walled feature.

## Signature

```csharp
System.Boolean ThinFeature {get; set;}
```

## Return Value

True to make a thin-walled sweep feature, false to not

## Remarks

To make a thin sweep, you must set this property before calling IFeatureManager::CreateFeature. You cannot make a thin-walled sweep feature after the sweep has been created, and you cannot edit a sweep feature to make it thin walled.

This property is not valid for swept-surface features.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.ThinWallType`
- `ISweepFeatureData.SetWallThickness`
- `ISweepFeatureData.IsThinFeature`
