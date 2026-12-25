---
type: property
interface: IBoundaryBossFeatureData
member: ThinFeatureReversed
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: true
---

# IBoundaryBossFeatureData.ThinFeatureReversed

Gets whether this thin feature boundary feature is reversed.

## Signature

```csharp
System.Boolean ThinFeatureReversed {get;}
```

## Return Value

True if this thin feature boundary feature is reversed, false if not

## Remarks

Before calling this property, call IBoundaryBossFeatureData::IsThinFeature to determine if the boundary feature is a thin feature.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.ThinFeatureThickness`
- `IBoundaryBossFeatureData.ThinFeatureType`
