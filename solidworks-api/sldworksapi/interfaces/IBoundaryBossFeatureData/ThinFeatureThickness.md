---
type: property
interface: IBoundaryBossFeatureData
member: ThinFeatureThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.ThinFeatureThickness

Gets or sets the thickness of this thin feature boundary feature.

## Signature

```csharp
System.Double ThinFeatureThickness(System.Boolean ThicknessDirection) {get; set;}
```

## Parameters

- `ThicknessDirection` (System.Boolean): Direction of thickness as defined in swBoundaryBossDirection_e

## Return Value

Thickness of this thin feature boundary feature

## Remarks

Before calling this property, call IBoundaryBossFeatureData::IsThinFeature to determine if the boundary feature is a thin feature.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.ThinFeatureReversed`
- `IBoundaryBossFeatureData.ThinFeatureType`
