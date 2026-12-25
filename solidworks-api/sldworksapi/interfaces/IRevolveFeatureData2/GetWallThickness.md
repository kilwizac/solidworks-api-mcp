---
type: method
interface: IRevolveFeatureData2
member: GetWallThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IRevolveFeatureData2.GetWallThickness

Gets the wall thickness of the thin revolution feature in forward or reverse direction.

## Signature

```csharp
System.Double GetWallThickness(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward feature direction, false for reverse

## Return Value

Wall thickness

## Remarks

This method only affects thin features.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IRevolveFeatureData2.IsThinFeature`
- `IRevolveFeatureData2.SetWallThickness`
- `IRevolveFeatureData2.ThinWallType`
