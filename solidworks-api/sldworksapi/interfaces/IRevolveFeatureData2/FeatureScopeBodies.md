---
type: property
interface: IRevolveFeatureData2
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRevolveFeatureData2.FeatureScopeBodies

Gets or sets the solid bodies that the revolve feature affects in a multibody part.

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

- `IRevolveFeatureData2.AutoSelect`
- `IRevolveFeatureData2.GetFeatureScopeBodiesCount`
- `IRevolveFeatureData2.IGetFeatureScopeBodies`
- `IRevolveFeatureData2.ISetFeatureScopeBodies`
- `IRevolveFeatureData2.FeatureScope`
