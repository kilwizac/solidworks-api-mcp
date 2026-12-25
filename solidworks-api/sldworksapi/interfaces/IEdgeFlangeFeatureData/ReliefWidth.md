---
type: property
interface: IEdgeFlangeFeatureData
member: ReliefWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReliefWidth

Gets or sets the width of the relief for this edge flange.

## Signature

```csharp
System.Double ReliefWidth {get; set;}
```

## Return Value

Relief width; default value is 0.0003683 m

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

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.PositionType`
- `IEdgeFlangeFeatureData.ReliefDepth`
- `IEdgeFlangeFeatureData.ReliefRatio`
- `IEdgeFlangeFeatureData.ReliefTearType`
