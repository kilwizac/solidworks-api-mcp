---
type: property
interface: IEdgeFlangeFeatureData
member: OffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.OffsetDistance

Gets or sets the flange length for this edge flange.

## Signature

```csharp
System.Double OffsetDistance {get; set;}
```

## Return Value

Value of the flange length; default is 0.0022098 m

## Remarks

This property is valid for all settings of IEdgeFlangeFeatureData::OffsetType except swFlangeOffsetTypes_e.swFlangeOffsetUpToVertex.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.OffsetDimType`
- `IEdgeFlangeFeatureData.OffsetReference`
- `IEdgeFlangeFeatureData.ReverseOffset`
