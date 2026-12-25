---
type: method
interface: ISweepFeatureData
member: GetWallThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.GetWallThickness

Gets the wall thickness, forward (Direction 1) or reverse (Direction 2), of this thin-walled sweep feature.

## Signature

```csharp
System.Double GetWallThickness(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for Direction 1, false for Direction 2

## Return Value

Wall thickness

## Remarks

This method is:
- valid only if ISweepFeatureData::IsThinFeature is true.
- not valid for swept-surface features.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.SetWallThickness`
- `ISweepFeatureData.ThinWallType`
- `ISweepFeatureData.IsThinFeature`
