---
type: property
interface: ISplitLineFeatureData
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.ReverseDirection

Gets or sets whether to reverse the direction of pull of this split line.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to reverse direction, false to not

## Remarks

If creating a projection split line, then ISplitLineFeatureData::SingleDirection must be set to true to access this property.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the ISplitLineFeatureData examples.

## See Also

- `ISplitLineFeatureData.PullDirectionBase`
- `ISplitLineFeatureData.PullDirectionType`
- `ISplitLineFeatureData.SingleDirection`
- `ISplitLineFeatureData.SplitType`
