---
type: property
interface: IExtrudeFeatureData2
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.FeatureScopeBodies

Gets or sets the solid bodies that the extrude feature affects in a multibody part.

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

- `IExtrudeFeatureData2.GetFeatureScopeBodiesCount`
- `IExtrudeFeatureData2.IGetFeatureScopeBodies`
- `IExtrudeFeatureData2.ISetFeatureScopeBodies`
- `IExtrudeFeatureData2.AutoSelect`
- `IExtrudeFeatureData2.FeatureScope`
