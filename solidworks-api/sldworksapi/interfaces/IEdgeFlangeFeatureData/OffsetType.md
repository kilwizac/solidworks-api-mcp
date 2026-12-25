---
type: property
interface: IEdgeFlangeFeatureData
member: OffsetType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.OffsetType

Gets or sets the flange length end condition for this edge flange.

## Signature

```csharp
System.Int32 OffsetType {get; set;}
```

## Return Value

Flange length end condition as defined in swFlangeOffsetTypes_e

## Remarks

This property can have one of the following values in swFlangeOffsetTypes_e:
- swFlangeOffsetBlind (default)
- swFlangeOffsetUptoEdgeAndMerge
- swFlangeOffsetUpToVertex

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.OffsetDimType`
- `IEdgeFlangeFeatureData.OffsetDistance`
- `IEdgeFlangeFeatureData.OffsetReference`
- `IEdgeFlangeFeatureData.ReverseOffset`
- `IEdgeFlangeFeatureData.BendAngle`
