---
type: property
interface: IEdgeFlangeFeatureData
member: ReversePositionOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReversePositionOffset

Gets or sets whether to reverse the flange position offset for this edge flange.

## Signature

```csharp
System.Boolean ReversePositionOffset {get; set;}
```

## Return Value

True reverses the flange position offset, false does not (default)

## Remarks

This property is valid only if IEdgeFlangeFeatureData::UsePositionOffset is set to true.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.PositionOffsetDistance`
- `IEdgeFlangeFeatureData.PositionOffsetReference`
- `IEdgeFlangeFeatureData.PositionOffsetType`
- `IEdgeFlangeFeatureData.UsePositionOffset`
