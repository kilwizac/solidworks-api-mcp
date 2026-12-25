---
type: property
interface: IExtrudeFeatureData2
member: PropagateFeatureToParts
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, parts]
readonly: false
---

# IExtrudeFeatureData2.PropagateFeatureToParts

Gets whether to propagate this assembly extrude feature to the parts that it affects in this model.

## Signature

```csharp
System.Boolean PropagateFeatureToParts {get; set;}
```

## Return Value

True to propagate this assembly extrude feature to the parts that it affects in the model, false to not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IExtrudeFeatureData2.AutoSelect`
- `IExtrudeFeatureData2.AutoSelectComponents`
- `IExtrudeFeatureData2.AssemblyFeatureScope`
