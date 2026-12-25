---
type: property
interface: IEdgeFlangeFeatureData
member: OffsetReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.OffsetReference

Gets or sets the flange length reference for this edge flange.

## Signature

```csharp
System.Object OffsetReference {get; set;}
```

## Return Value

Flange length reference for this edge flange

## Remarks

This property is valid for all settings of IEdgeFlangeFeatureData::OffsetType except swFlangeOffsetTypes_e.swFlangeOffsetBlind.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.OffsetDimType`
- `IEdgeFlangeFeatureData.OffsetDistance`
- `IEdgeFlangeFeatureData.ReverseOffset`
