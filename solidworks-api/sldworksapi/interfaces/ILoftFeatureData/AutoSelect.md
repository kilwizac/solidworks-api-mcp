---
type: property
interface: ILoftFeatureData
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
readonly: false
---

# ILoftFeatureData.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the loft feature to affect in a multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for ILoftFeatureData::FeatureScopeBodies or ILoftFeatureData::ISetFeatureScopeBodies

## Remarks

This property is only available when the ILoftFeatureData::FeatureScope property is true. The loft feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftFeatureData.GetFeatureScopeBodiesCount`
- `ILoftFeatureData.IGetFeatureScopeBodies`
