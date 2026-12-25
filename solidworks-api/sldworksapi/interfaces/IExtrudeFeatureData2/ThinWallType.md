---
type: property
interface: IExtrudeFeatureData2
member: ThinWallType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.ThinWallType

Gets or sets the thin wall type for a thin base extrude feature.

## Signature

```csharp
System.Int32 ThinWallType {get; set;}
```

## Return Value

Thin feature type:
- 0 = One Direction
- 1 = One Direction Reverse
- 2 = Mid Plane
- 3 = Two Direction

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.IsThinFeature`
- `IExtrudeFeatureData2.SetWallThickness`
- `IExtrudeFeatureData2.GetWallThickness`
- `IExtrudeFeatureData2.CapEnds`
- `IExtrudeFeatureData2.CapThickness`
