---
type: property
interface: IBoundaryBossFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.FeatureScopeBodies

Gets or sets the bodies that this boundary feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of bodies that this boundary feature affects

## Remarks

This property is only available when:
- IBoundaryBossFeatureData::FeatureScope is true.
- curves are faces or edges.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.AutoSelect`
- `IBoundaryBossFeatureData.FeatureScopeBodiesCount`
