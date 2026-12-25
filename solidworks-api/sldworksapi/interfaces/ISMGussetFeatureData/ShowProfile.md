---
type: property
interface: ISMGussetFeatureData
member: ShowProfile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ShowProfile

Gets or sets whether to display the profile of the gusset in its flattened state.

## Signature

```csharp
System.Boolean ShowProfile {get; set;}
```

## Return Value

True to display the profile of the flattened gusset, false to not

## Remarks

This property is valid only if ISMGussetFeatureData::OverrideDocSettings is true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISMGussetFeatureData examples.

## See Also

- `ISMGussetFeatureData.ShowCenter`
