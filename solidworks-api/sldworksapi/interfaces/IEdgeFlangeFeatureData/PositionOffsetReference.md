---
type: property
interface: IEdgeFlangeFeatureData
member: PositionOffsetReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.PositionOffsetReference

Gets or sets the flange position offset reference for this edge flange.

## Signature

```csharp
System.Object PositionOffsetReference {get; set;}
```

## Return Value

Flange position offset reference for this edge flange

## Remarks

This property is valid only if:
- IEdgeFlangeFeatureData::UsePositionOffset is set to true,

- and -

- IEdgeFlangeFeatureData::PositionOffsetType is set to swFlangeOffsetTypes_e.:
  - swFlangeOffsetUpToVertex
  - swFlangeOffsetUpToSurface
  - swFlangeOffsetFromSurface

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.PositionOffsetDistance`
- `IEdgeFlangeFeatureData.ReversePositionOffset`
