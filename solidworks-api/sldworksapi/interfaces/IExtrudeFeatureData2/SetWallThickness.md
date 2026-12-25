---
type: method
interface: IExtrudeFeatureData2
member: SetWallThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetWallThickness

Sets the wall thickness of the thin extrusion feature in a forward or reverse direction.

## Signature

```csharp
void SetWallThickness(System.Boolean Forward, System.Double WallThickness)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `WallThickness` (System.Double): True for forward feature direction, false for reverse

## Remarks

This method is relevant only for thin features.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.ThinWallType`
- `IExtrudeFeatureData2.IsThinFeature`
- `IExtrudeFeatureData2.GetWallThickness`
- `IExtrudeFeatureData2.CapEnds`
- `IExtrudeFeatureData2.CapThickness`
