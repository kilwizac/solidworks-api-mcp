---
type: property
interface: IEdgeFlangeFeatureData
member: OffsetDimType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.OffsetDimType

Gets or sets the flange length origin type for dimensioning this edge flange.

## Signature

```csharp
System.Int32 OffsetDimType {get; set;}
```

## Return Value

Dimensioning origin type as defined in swFlangeDimTypes_e

## Remarks

This property is valid only if IEdgeFlangeFeatureData::OffsetType is not set to swFlangeOffsetTypes_e.swFlangeOffsetUpToVertex.

The default value of this property is swFlangeDimTypes_e.swFlangeDimTypeInnerVirtualSharp.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.OffsetDistance`
- `IEdgeFlangeFeatureData.UsePositionOffset`
- `IEdgeFlangeFeatureData.OffsetType`
- `IEdgeFlangeFeatureData.ReverseOffset`
