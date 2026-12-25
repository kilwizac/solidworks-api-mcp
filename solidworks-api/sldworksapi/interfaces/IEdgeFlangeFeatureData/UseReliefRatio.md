---
type: property
interface: IEdgeFlangeFeatureData
member: UseReliefRatio
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.UseReliefRatio

Gets or sets whether to use the relief ratio for this edge flange.

## Signature

```csharp
System.Boolean UseReliefRatio {get; set;}
```

## Return Value

True uses the relief ratio (default), false does not

## Remarks

This property is valid only if

- IEdgeFlangeFeatureData::UseDefaultBendRelief is false

- and -

- IEdgeFlangeFeatureData::AutoReliefType is set to swSheetMetalReliefTypes_e.:
  - swSheetMetalReliefObround

- or -

- swSheetMetalReliefRectangle.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.ReliefRatio`
- `IEdgeFlangeFeatureData.ReliefTearType`
- `IEdgeFlangeFeatureData.ReliefWidth`
- `IEdgeFlangeFeatureData.ReliefDepth`
