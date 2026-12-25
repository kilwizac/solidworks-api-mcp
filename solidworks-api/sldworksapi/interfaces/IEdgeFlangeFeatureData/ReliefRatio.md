---
type: property
interface: IEdgeFlangeFeatureData
member: ReliefRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReliefRatio

Gets or sets the relief ratio for this edge flange.

## Signature

```csharp
System.Double ReliefRatio {get; set;}
```

## Return Value

Relief ratio; default value is 0.5

## Remarks

This property is valid only if:
- IEdgeFlangeFeatureData::UseDefaultBendRelief is set to false,

- and -

- IEdgeFlangeFeatureData::UseReliefRatio is true.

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

- `IEdgeFlangeFeatureData.ReliefDepth`
- `IEdgeFlangeFeatureData.ReliefTearType`
- `IEdgeFlangeFeatureData.ReliefWidth`
