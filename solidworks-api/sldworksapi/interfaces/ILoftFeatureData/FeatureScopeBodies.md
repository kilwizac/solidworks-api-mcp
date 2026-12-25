---
type: property
interface: ILoftFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.FeatureScopeBodies

Gets or sets the solid bodies that the loft feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the feature affects

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftFeatureData.GetFeatureScopeBodiesCount`
- `ILoftFeatureData.IGetFeatureScopeBodies`
- `ILoftFeatureData.ISetFeatureScopeBodies`
- `ILoftFeatureData.AutoSelect`
- `ILoftFeatureData.FeatureScope`
