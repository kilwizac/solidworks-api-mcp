---
type: property
interface: IThickenFeatureData
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IThickenFeatureData.FeatureScope

Gets or sets whether to use scope for the thicken feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

When:
- true, only the specified bodies in the multibody part are affected by the thicken feature
- false, all of the bodies in the multibody part are affected by the thicken feature

## Remarks

The thicken feature is expanded along the plane on which the feature is created and affects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IThickenFeatureData.GetFeatureScopeBodiesCount`
- `IThickenFeatureData.IGetFeatureScopeBodies`
- `IThickenFeatureData.ISetFeatureScopeBodies`
- `IThickenFeatureData.AutoSelect`
- `IThickenFeatureData.FeatureScopeBodies`
