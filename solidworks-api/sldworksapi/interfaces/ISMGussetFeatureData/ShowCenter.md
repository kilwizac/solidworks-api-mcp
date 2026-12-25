---
type: property
interface: ISMGussetFeatureData
member: ShowCenter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ShowCenter

Gets or sets whether to display the center marks of the gusset in its flattened state.

## Signature

```csharp
System.Boolean ShowCenter {get; set;}
```

## Return Value

True to display the center marks of the flattened gusset, false to not

## Remarks

This property is valid only if ISMGussetFeatureData::OverrideDocSettings is true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISMGussetFeatureData examples.

## See Also

- `ISMGussetFeatureData.ShowProfile`
