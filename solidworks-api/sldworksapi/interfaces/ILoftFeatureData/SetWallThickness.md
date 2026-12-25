---
type: method
interface: ILoftFeatureData
member: SetWallThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.SetWallThickness

Sets the wall thickness for this loft feature in the forward or reverse direction.

## Signature

```csharp
void SetWallThickness(System.Boolean Forward, System.Double WallThickness)
```

## Parameters

- `Forward` (System.Boolean): True for forward feature direction, false for reverse
- `WallThickness` (System.Double): Wall thickness

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.GetWallThickness`
- `ILoftFeatureData.IsThinFeature`
- `ILoftFeatureData.ThinWallType`
