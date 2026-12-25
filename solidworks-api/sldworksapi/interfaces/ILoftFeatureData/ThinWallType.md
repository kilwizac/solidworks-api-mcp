---
type: property
interface: ILoftFeatureData
member: ThinWallType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.ThinWallType

Gets or sets the thin wall type for this loft feature.

## Signature

```csharp
System.Int16 ThinWallType {get; set;}
```

## Return Value

Thin feature type:
- 0 = One direction
- 1 = One direction reverse
- 2 = Midplane
- 3 = Two direction

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.IsThinFeature`
- `ILoftFeatureData.GetWallThickness`
- `ILoftFeatureData.SetWallThickness`
