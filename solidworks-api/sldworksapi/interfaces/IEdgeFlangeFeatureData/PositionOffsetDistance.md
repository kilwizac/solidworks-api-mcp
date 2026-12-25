---
type: property
interface: IEdgeFlangeFeatureData
member: PositionOffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.PositionOffsetDistance

Gets or sets the flange position offset for this edge flange.

## Signature

```csharp
System.Double PositionOffsetDistance {get; set;}
```

## Return Value

Flange position offset value; default value is 0.01 m

## Remarks

This property is valid only if:
- IEdgeFlangeFeatureData::UsePositionOffset is set to true,

- and -

- IEdgeflangeFeatureData::PostionOffsetType is set to either swFlangeOffsetTypes_e.swFlangeOffsetFromSurface or swFlangeOffsetTypes_e.swFlangeOffsetBlind.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.PositionOffsetReference`
- `IEdgeFlangeFeatureData.ReversePositionOffset`
