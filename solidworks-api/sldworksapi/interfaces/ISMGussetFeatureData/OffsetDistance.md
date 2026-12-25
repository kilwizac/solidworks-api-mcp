---
type: property
interface: ISMGussetFeatureData
member: OffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.OffsetDistance

Gets or sets the offset of the gusset's section plane from a specified reference point.

## Signature

```csharp
System.Double OffsetDistance {get; set;}
```

## Return Value

Gusset section plane offset

## Remarks

This property is valid only if ISMGussetFeatureData::UseOffset is true.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.

## See Also

- `ISMGussetFeatureData.FlipOffset`
