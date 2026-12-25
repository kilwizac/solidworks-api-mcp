---
type: property
interface: IEdgeFlangeFeatureData
member: UsePositionOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.UsePositionOffset

Gets or sets whether to offset this edge flange from the sheet metal body.

## Signature

```csharp
System.Boolean UsePositionOffset {get; set;}
```

## Return Value

True offsets the flange position, false does not (default)

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

See the IEdgeFlangeFeatureData examples.

## See Also

- `IEdgeFlangeFeatureData.PositionOffsetDistance`
- `IEdgeFlangeFeatureData.PositionOffsetReference`
- `IEdgeFlangeFeatureData.PositionOffsetType`
- `IEdgeFlangeFeatureData.ReversePositionOffset`
