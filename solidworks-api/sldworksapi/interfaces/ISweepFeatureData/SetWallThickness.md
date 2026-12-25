---
type: method
interface: ISweepFeatureData
member: SetWallThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.SetWallThickness

Sets the wall thickness, forward (Direction 1) or reverse (Direction 2), of this thin-walled sweep feature.

## Signature

```csharp
void SetWallThickness(System.Boolean Forward, System.Double WallThickness)
```

## Parameters

- `Forward` (System.Boolean): True for Direction 1, false for Direction 2 (see Remarks)
- `WallThickness` (System.Double): Wall thickness

## Remarks

This method:
- is valid only if ISweepFeatureData::IsThinFeature is true.
- sets the thickness in Direction 1 and Direction 2, depending on ISweepFeaureData::ThinWallType.
- is not valid for swept-surface features.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.IsThinFeature`
- `ISweepFeatureData.GetWallThickness`
- `ISweepFeatureData.ThinFeature`
