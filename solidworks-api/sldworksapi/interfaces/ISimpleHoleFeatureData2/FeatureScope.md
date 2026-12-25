---
type: property
interface: ISimpleHoleFeatureData2
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
readonly: false
---

# ISimpleHoleFeatureData2.FeatureScope

Gets or sets whether to use scope for the simple hole feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

True only the specified bodies in the multibody part are affected by the feature, false all of the bodies in the multibody part are affected by the feature

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleHoleFeatureData2.GetFeatureScopeBodiesCount`
- `ISimpleHoleFeatureData2.IGetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.ISetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.AutoSelect`
- `ISimpleHoleFeatureData2.FeatureScopeBodies`
