---
type: method
interface: IExtrudeFeatureData2
member: GetWallThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.GetWallThickness

Gets the wall thickness of the thin extrusion feature in forward or reverse direction.

## Signature

```csharp
System.Double GetWallThickness(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward feature direction, false for reverse

## Return Value

Wall thickness

## Remarks

This method is relevant only for thin features.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.IsThinFeature`
- `IExtrudeFeatureData2.SetWallThickness`
- `IExtrudeFeatureData2.ThinWallType`
- `IExtrudeFeatureData2.CapEnds`
- `IExtrudeFeatureData2.CapThickness`
