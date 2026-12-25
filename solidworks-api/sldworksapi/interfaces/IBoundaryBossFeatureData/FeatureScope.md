---
type: property
interface: IBoundaryBossFeatureData
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.FeatureScope

Gets or sets whether to use scope for the boundary feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

True if only the specified bodies in the multibody part are affected by the boundary feature, false if all of the bodies in the multibody part are affected by the boundary feature

## Remarks

This property is only available when the curves are faces or edges.

The boundary feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.AutoSelect`
- `IBoundaryBossFeatureData.FeatureScopeBodiesCount`
