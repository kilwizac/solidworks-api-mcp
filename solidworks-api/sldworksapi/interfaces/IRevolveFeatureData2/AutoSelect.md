---
type: property
interface: IRevolveFeatureData2
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
readonly: false
---

# IRevolveFeatureData2.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the revolve feature to affect in a multibody body.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for IRevolveFeatureData2::FeatureScopeBodies or IRevolveFeatureData2::ISetFeatureScopeBodies

## Remarks

This property is only available when the IRevolveFeatureData2::FeatureScope property is true. The revolve feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.GetFeatureScopeBodiesCount`
- `IRevolveFeatureData2.IGetFeatureScopeBodies`
