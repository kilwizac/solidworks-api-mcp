---
type: method
interface: ILoftFeatureData
member: GetWallThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.GetWallThickness

Gets the wall thickness in the specified direction for this loft feature.

## Signature

```csharp
System.Double GetWallThickness(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse

## Return Value

Wall thickness

## Availability

SolidWorkls 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.IsThinFeature`
- `ILoftFeatureData.SetWallThickness`
- `ILoftFeatureData.ThinWallType`
