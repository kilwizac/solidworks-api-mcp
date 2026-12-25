---
type: method
interface: IRevolveFeatureData2
member: SetWallThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IRevolveFeatureData2.SetWallThickness

Sets the wall thickness of the thin revolution feature in forward/reverse direction.

## Signature

```csharp
void SetWallThickness(System.Boolean Forward, System.Double WallThickness)
```

## Parameters

- `Forward` (System.Boolean): True for forward feature direction, false for reverse
- `WallThickness` (System.Double): Wall thickness

## Remarks

This method only affects thin features.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IRevolveFeatureData2.GetWallThickness`
- `IRevolveFeatureData2.IsThinFeature`
- `IRevolveFeatureData2.ThinWallType`
