---
type: property
interface: IThickenFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IThickenFeatureData.FeatureScopeBodies

Gets or sets the solid bodies that the thicken feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the feature affects

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IThickenFeatureData.GetFeatureScopeBodiesCount`
- `IThickenFeatureData.IGetFeatureScopeBodies`
- `IThickenFeatureData.ISetFeatureScopeBodies`
- `IThickenFeatureData.AutoSelect`
- `IThickenFeatureData.FeatureScope`
