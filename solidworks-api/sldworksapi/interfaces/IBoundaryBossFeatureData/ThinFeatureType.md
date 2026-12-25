---
type: property
interface: IBoundaryBossFeatureData
member: ThinFeatureType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.ThinFeatureType

Gets or sets the type of thin feature for this boundary feature.

## Signature

```csharp
System.Int32 ThinFeatureType {get; set;}
```

## Return Value

Type of thin feature as defined in swThinWallType_e

## Remarks

Before calling this property, call IBoundaryBossFeatureData::IsThinFeature to determine if the boundary feature is a thin feature.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.ThinFeatureReversed`
- `IBoundaryBossFeatureData.ThinFeatureThickness`
