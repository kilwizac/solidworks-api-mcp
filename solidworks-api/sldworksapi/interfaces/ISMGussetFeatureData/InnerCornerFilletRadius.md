---
type: property
interface: ISMGussetFeatureData
member: InnerCornerFilletRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.InnerCornerFilletRadius

Gets or sets the fillet radius for the inner corners of this gusset.

## Signature

```csharp
System.Double InnerCornerFilletRadius {get; set;}
```

## Return Value

Inner corner fillet radius

## Remarks

This property is valid only if ISMGussetFeatureData::FilletInnerCorners is true.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.

## See Also

- `ISMGussetFeatureData.OuterCornerFilletRadius`
