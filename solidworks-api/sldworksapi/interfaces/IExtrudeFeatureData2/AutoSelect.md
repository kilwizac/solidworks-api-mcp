---
type: property
interface: IExtrudeFeatureData2
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
readonly: false
---

# IExtrudeFeatureData2.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the extrude feature to affect in the multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for IExtrudeFeatureData2::FeatureScopeBodies and IExtrudeFeatureData2::ISetFeatureScopeBodies

## Remarks

This property is only available when the IExtrudeFeatureData2::FeatureScope property is true. The extrude feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.GetFeatureScopeBodiesCount`
- `IExtrudeFeatureData2.IGetFeatureScopeBodies`
