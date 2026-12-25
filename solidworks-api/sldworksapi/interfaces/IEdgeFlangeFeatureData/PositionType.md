---
type: property
interface: IEdgeFlangeFeatureData
member: PositionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.PositionType

Gets or sets the flange position of this edge flange.

## Signature

```csharp
System.Int32 PositionType {get; set;}
```

## Return Value

Position type as defined in swFlangePositionTypes_e

## Remarks

The default value of this property is swFlangePositionTypes_e.swFlangePositionTypeMaterialInside.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.GetPositionReferenceType`
- `IEdgeFlangeFeatureData.PositionOffsetDistance`
- `IEdgeFlangeFeatureData.PositionOffsetReference`
- `IEdgeFlangeFeatureData.PositionOffsetType`
- `IEdgeFlangeFeatureData.ReversePositionOffset`
- `IEdgeFlangeFeatureData.UsePositionOffset`
- `IEdgeFlangeFeatureData.UsePositionTrimSideBends`
