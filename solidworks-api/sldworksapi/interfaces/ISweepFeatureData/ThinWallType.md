---
type: property
interface: ISweepFeatureData
member: ThinWallType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.ThinWallType

Gets or sets the type of this thin-walled sweep feature.

## Signature

```csharp
System.Int16 ThinWallType {get; set;}
```

## Return Value

- 0 = One Direction
- 1 = One Direction Reverse
- 2 = MidPlane
- 3 = Two Directions

## Remarks

This property is:
- only valid if ISweepFeatureData::IsThinFeature is true.
- not valid for swept-surface features.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.SetWallThickness`
- `ISweepFeatureData.IsThinFeature`
- `ISweepFeatureData.GetWallThickness`
- `ISweepFeatureData.ThinFeature`
