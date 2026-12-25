---
type: property
interface: IBoundaryBossFeatureData
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, selections]
readonly: false
---

# IBoundaryBossFeatureData.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the boundary feature to affect in the multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies

## Remarks

This property is only available when:
- IBoundaryBossFeatureData::FeatureScope property is true.
- curves are faces or edges.

The boundary feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.FeatureScopeBodiesCount`
