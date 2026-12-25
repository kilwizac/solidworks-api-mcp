---
type: method
interface: ISweepFeatureData
member: IsThinFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.IsThinFeature

Gets whether this is a thin-walled sweep feature.

## Signature

```csharp
System.Boolean IsThinFeature()
```

## Return Value

True if a thin-walled sweep feature, false if not

## Remarks

Note that you can make a sweep feature thin-walled only by setting ISweepFeatureData::ThinFeature at the time of creation.

This method is not valid for swept-surface features.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.SetWallThickness`
- `ISweepFeatureData.ThinWallType`
- `ISweepFeatureData.GetWallThickness`
