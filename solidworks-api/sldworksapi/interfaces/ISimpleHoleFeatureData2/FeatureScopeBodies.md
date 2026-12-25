---
type: property
interface: ISimpleHoleFeatureData2
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
readonly: false
---

# ISimpleHoleFeatureData2.FeatureScopeBodies

Gets or sets the solid bodies that the simple hole feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the simple hole feature affects

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleHoleFeatureData2.GetFeatureScopeBodiesCount`
- `ISimpleHoleFeatureData2.IGetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.ISetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.AutoSelect`
- `ISimpleHoleFeatureData2.FeatureScope`
