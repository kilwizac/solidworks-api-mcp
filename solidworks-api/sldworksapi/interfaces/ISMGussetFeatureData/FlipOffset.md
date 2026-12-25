---
type: property
interface: ISMGussetFeatureData
member: FlipOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.FlipOffset

Gets or sets whether to offset the gusset section plane on the opposite side of the specified reference point.

## Signature

```csharp
System.Boolean FlipOffset {get; set;}
```

## Return Value

True to offset the gusset section plane on the opposite side of the reference point, false to not

## Remarks

This property is valid only if ISMGussetFeatureData::UseOffset is true.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.

## See Also

- `ISMGussetFeatureData.OffsetDistance`
