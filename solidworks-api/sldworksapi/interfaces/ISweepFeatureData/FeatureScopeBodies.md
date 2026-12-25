---
type: property
interface: ISweepFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.FeatureScopeBodies

Gets or sets the solid bodies in a multibody part affected by this sweep feature.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the feature affects

## Remarks

This property is valid only if ISweepFeatureData::FeatureScope is set to true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISweepFeatureData.GetFeatureScopeBodiesCount`
- `ISweepFeatureData.IGetFeatureScopeBodies`
- `ISweepFeatureData.ISetFeatureScopeBodies`
- `ISweepFeatureData.AutoSelect`
