---
type: property
interface: ISweepFeatureData
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.FeatureScope

Gets or sets whether to use scope in a multibody part for this sweep feature.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

When:
- true (default), only specified bodies in the multibody part are affected by the sweep feature
- false, all of the bodies in the multibody part are affected by the sweep feature

## Remarks

The sweep feature is expanded along the plane on which the feature is created and affects all or only the specified bodies it intersects. Use ISweepFeatureData::FeatureScopeBodies to specify the bodies.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetFeatureScopeBodiesCount`
- `ISweepFeatureData.IGetFeatureScopeBodies`
- `ISweepFeatureData.ISetFeatureScopeBodies`
- `ISweepFeatureData.AutoSelect`
