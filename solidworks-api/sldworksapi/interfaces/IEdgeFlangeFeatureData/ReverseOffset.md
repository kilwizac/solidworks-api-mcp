---
type: property
interface: IEdgeFlangeFeatureData
member: ReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReverseOffset

Gets or sets whether to flip the flange length for this edge flange.

## Signature

```csharp
System.Boolean ReverseOffset {get; set;}
```

## Return Value

True flips the flange length, false does not (default)

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.OffsetDimType`
- `IEdgeFlangeFeatureData.OffsetDistance`
- `IEdgeFlangeFeatureData.OffsetReference`
- `IEdgeFlangeFeatureData.OffsetType`
