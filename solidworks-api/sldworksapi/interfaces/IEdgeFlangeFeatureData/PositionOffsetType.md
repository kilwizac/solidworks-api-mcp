---
type: property
interface: IEdgeFlangeFeatureData
member: PositionOffsetType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.PositionOffsetType

Gets or sets the flange position offset end condition of this edge flange.

## Signature

```csharp
System.Int32 PositionOffsetType {get; set;}
```

## Return Value

Flange position offset end condition as defined in swFlangeOffsetTypes_e

## Remarks

This property is valid only if IEdgeFlangeFeatureData::UsePositionOffset is set to true.

The default value of this property is swFlangeOffsetTypes_e.swFlangeOffsetBlind.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.PositionOffsetDistance`
- `IEdgeFlangeFeatureData.PositionOffsetReference`
- `IEdgeFlangeFeatureData.ReversePositionOffset`
- `IEdgeFlangeFeatureData.UsePositionTrimSideBends`
