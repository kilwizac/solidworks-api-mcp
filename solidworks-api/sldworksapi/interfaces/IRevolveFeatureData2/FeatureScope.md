---
type: property
interface: IRevolveFeatureData2
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRevolveFeatureData2.FeatureScope

Gets or sets whether to use scope for the revolve feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

True if only the specified bodies in the multibody part are affected by the feature, false if all of the bodies in the multibody part are affected by the revolve feature

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.AutoSelect`
- `IRevolveFeatureData2.GetFeatureScopeBodiesCount`
- `IRevolveFeatureData2.IGetFeatureScopeBodies`
- `IRevolveFeatureData2.ISetFeatureScopeBodies`
- `IRevolveFeatureData2.FeatureScopeBodies`
